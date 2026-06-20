import { type Request, type Response, type NextFunction } from "express";
import jwt from "jsonwebtoken";

type AuthTokenPayload = jwt.JwtPayload & {
  userId: string;
};

function auth(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies["x-auth-token"];

  if (!token) {
    return res.status(401).send("Missing auth token");
  }
  //At this point, we have a token
  let decoded: string | jwt.JwtPayload;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET as string);
  } catch {
    return res.status(401).send("Invalid auth token");
  }
  //At this point, the token is valid
  if (typeof decoded === "string" || typeof decoded.userId !== "string") {
    return res.status(401).send("Invalid auth token");
  }
  //At this point, we have a valid token is the correct shapeq

  req.userId = (decoded as AuthTokenPayload).userId;
  next();
}
export default auth;
