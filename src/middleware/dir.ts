import { type Request, type Response, type NextFunction } from "express";
import path from "node:path";
import fs from "node:fs";
//This middleware create the user directory, so the user can
//store profile picture and other images
function dir(req: Request, res: Response, next: NextFunction) {
  const userId = req.userId;
  if (!userId) throw new Error("user is undefined");

  const profileImageDir = path.resolve(process.cwd(), `uploads/${userId}`);
  fs.mkdirSync(profileImageDir, { recursive: true });
  next();
}
export default dir;
