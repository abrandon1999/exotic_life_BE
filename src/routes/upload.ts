//FIXME: test Route
import express, { type Request, type Response } from "express";
import auth from "../middleware/auth.js";

const router = express.Router();
const endPoint = "/";

router.post(endPoint, auth, (req: Request, res: Response) => {
  console.log("userId", req.userId);
  res.status(201).send("Upload successful");
  console.log("Upload successful");
});
export default router;
