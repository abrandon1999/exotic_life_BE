import express, { type Request, type Response } from "express";
import path from "node:path";
import multer from "multer";
import asyncMiddleware from "../middleware/async.js";
import auth from "../middleware/auth.js";
import checkUser from "../middleware/checkUser.js";
import dir from "../middleware/dir.js";
import { profileSchema, type ProfileBody } from "../types/profileSchema.js";
import bodyValidate from "../middleware/bodyValidate.js";
import { prisma } from "../lib/prismaClient.js";
const endPoint = "/";
const router = express.Router();

const profileImageStorage = multer.diskStorage({
  destination: (req, _file, cb) => {
    cb(null, path.resolve(process.cwd(), `uploads/${req.userId}`));
  },
  filename: (_req, file, cb) => {
    cb(null, `${Date.now()}--${file.originalname}`);
  },
});

const uploadProfileImage = multer({
  storage: profileImageStorage,
  limits: {
    fileSize: 2 * 1024 * 1024,
  },
  fileFilter: (_req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      cb(new Error("Only image uploads are allowed"));
      return;
    }

    cb(null, true);
  },
});
router.get(
  `${endPoint}:id`,
  checkUser,
  asyncMiddleware(async (req: Request, res: Response) => {
    const userId = req.params.id as string;
    const profile = await prisma.profile.findUnique({
      where: {
        userId,
      },
      include: {
        image: true,
      },
    });
    if (!profile) return res.status(400).send("profile not in System");
    // At this point, we have the user's profile
    const userRequest = req.userId;
    res.status(200).json({ ...profile, userRequest });
  }),
);
router.put(
  endPoint,
  auth,
  dir,
  uploadProfileImage.single("image"),
  bodyValidate(profileSchema),
  asyncMiddleware(async (req: Request<{}, {}, ProfileBody>, res: Response) => {
    const interests = req.body.interests;

    const profile = {
      userId: req.userId || "",
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      gender: req.body.gender,
      color: req.body.color,
      interests,
      image: req.file
        ? {
            filename: req.file.filename,
            path: `/uploads/${req.userId}/${req.file.filename}`,
            mimetype: req.file.mimetype,
            size: req.file.size,
          }
        : null,
    };

    const image = profile.image
      ? await prisma.image.create({
          data: {
            userId: profile.userId,
            filename: profile.image.filename,
            path: profile.image.path,
            mimetype: profile.image.mimetype,
            size: profile.image.size,
            isProfile: true,
          },
        })
      : null;

    const savedProfile = await prisma.profile.upsert({
      where: {
        userId: profile.userId,
      },
      create: {
        userId: profile.userId,
        firstName: profile.firstName,
        lastName: profile.lastName,
        gender: profile.gender,
        color: profile.color,
        interests: profile.interests,
        ...(image ? { imageId: image.id } : {}),
      },
      update: {
        firstName: profile.firstName,
        lastName: profile.lastName,
        gender: profile.gender,
        color: profile.color,
        interests: profile.interests,
        ...(image ? { imageId: image.id } : {}),
      },
      include: {
        image: true,
      },
    });

    res.status(200).json(savedProfile);
    //console.log("profile Success");
  }),
);

export default router;
