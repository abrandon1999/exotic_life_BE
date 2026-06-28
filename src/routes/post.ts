import express, { type Request, type Response } from "express";
import path from "node:path";
import multer from "multer";
import { z } from "zod";
import auth from "../middleware/auth.js";
import asyncMiddleware from "../middleware/async.js";
import dir from "../middleware/dir.js";
import bodyValidate from "../middleware/bodyValidate.js";
import { prisma } from "../lib/prismaClient.js";
const endPoint = "/";
const router = express.Router();

const postSchema = z
  .object({
    title: z.string().min(1).max(255),
    description: z.string().max(2000).optional(),
  })
  .strict();
type PostBody = z.infer<typeof postSchema>;

const postImageStorage = multer.diskStorage({
  destination: (req, _file, cb) => {
    cb(null, path.resolve(process.cwd(), `uploads/${req.userId}`));
  },
  filename: (_req, file, cb) => {
    cb(null, `${Date.now()}--${file.originalname}`);
  },
});

const uploadPostImages = multer({
  storage: postImageStorage,
  limits: {
    files: 4,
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
  endPoint,
  asyncMiddleware(async (_req: Request, res: Response) => {
    const posts = await prisma.post.findMany({
      include: {
        images: true,
        user: {
          select: {
            id: true,
            name: true,
            profile: {
              select: {
                image: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.status(200).json(posts);
  }),
);
router.post(
  endPoint,
  auth,
  dir,
  uploadPostImages.array("images", 4),
  bodyValidate(postSchema),
  asyncMiddleware(async (req: Request<{}, {}, PostBody>, res: Response) => {
    const userId = req.userId || "";
    const files = Array.isArray(req.files) ? req.files : [];

    const post = await prisma.post.create({
      data: {
        userId,
        title: req.body.title,
        description: req.body.description ?? null,
        images: {
          create: files.map((file) => ({
            userId,
            filename: file.filename,
            path: `/uploads/${userId}/${file.filename}`,
            mimetype: file.mimetype,
            size: file.size,
          })),
        },
      },
      include: {
        images: true,
      },
    });

    res.status(201).json(post);
  }),
);

export default router;
