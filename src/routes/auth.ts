import express, { type Request, type Response } from "express";
import auth from "../middleware/auth.js";

const router = express.Router();

router.get("/me", auth, (req: Request, res: Response) => {
  res.status(200).json({ userId: req.userId });
});

export default router;
