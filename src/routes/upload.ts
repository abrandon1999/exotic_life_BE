//FIXME: test Route
import express, { type Request, type Response } from "express";
import auth from "../middleware/auth.js";
import dir from "../middleware/dir.js";
import multer from "multer";

const router = express.Router();
const endPoint = "/";
const fileStorageEngine = multer.diskStorage({
  destination: (req, file, cb) => {
    const userId = req.userId;
    if (!userId) throw new Error("user is undefined");
    cb(null, `uploads/${userId}`);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "--" + file.originalname);
  },
});
const upload = multer({ storage: fileStorageEngine });
router.post(
  endPoint,
  auth,
  dir,
  upload.single("profile"),
  (req: Request, res: Response) => {
    res.status(201).send("Upload successful");
    console.log("Upload successful");
  },
);
export default router;
