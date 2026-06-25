import express, { type Request, type Response } from "express";
import path from "node:path";
import multer from "multer";
import auth from "../middleware/auth.js";
import asyncMiddleware from "../middleware/async.js";
import dir from "../middleware/dir.js";
const endPoint = "/";
const router = express.Router();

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

router.post(
  endPoint,
  auth,
  dir,
  uploadPostImages.array("images", 4),
  asyncMiddleware(async (req: Request, res: Response) => {
    console.log(req.body);
    console.log(req.files);
    res.status(201).send("ok");
  }),
);

export default router;
