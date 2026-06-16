//FIXME: test Route
import express, { type Request, type Response } from "express";

const router = express.Router();
const endPoint = "/";

router.post(endPoint, (req: Request, res: Response) => {
  res.send("Upload successful");
  console.log("Upload successful");
});
export default router;
