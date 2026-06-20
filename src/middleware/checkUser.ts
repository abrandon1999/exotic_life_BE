import { type Request, type Response, type NextFunction } from "express";
import jwt from "jsonwebtoken";

type AuthTokenPayload = jwt.JwtPayload & {
  userId: string;
};

function checkUser(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies["x-auth-token"];

  if (!token) {
    next();
    return;
  }
  //At this point, we have a token
  let decoded: string | jwt.JwtPayload;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET as string);
  } catch {
    next();
    return;
  }
  //At this point, the token is valid
  if (typeof decoded === "string" || typeof decoded.userId !== "string") {
    next();
    return;
  }
  //At this point, we have a valid token

  req.userId = (decoded as AuthTokenPayload).userId;
  next();
}
export default checkUser;
