import express, { type Request, type Response } from "express";
import { prisma } from "../lib/prismaClient.js";
import { verifyPassword } from "../lib/hashingPassword.js";
import { z } from "zod";
import bodyValidate from "../middleware/bodyValidate.js";
import asyncMiddleware from "../middleware/async.js";
import generateToken from "../lib/generateToken.js";

const endPoint = "/";
const router = express.Router();
const loginSchema = z
  .object({
    email: z.email(),
    password: z.string().min(5).max(255),
  })
  .strict();
type loginBody = z.infer<typeof loginSchema>;

router.post(
  endPoint,
  bodyValidate(loginSchema),
  asyncMiddleware(async (req: Request<{}, {}, loginBody>, res: Response) => {
    //At this point, the req.body is validated using middleware
    const user = req.body;
    // verify user existence
    const userFound = await prisma.user.findFirst({
      where: { email: user.email },
    });
    if (!userFound) return res.status(400).send("User is not in the system..."); //FIXME: security issue
    //At this point the user is in the system
    //Validate user password
    const verifiedPassword = await verifyPassword(
      userFound.password,
      user.password,
    );
    if (!verifiedPassword) return res.status(400).send("invalid Password"); //FIXME: security issue
    //At this point the user's password is verified
    //Generate user's Token
    const token = generateToken(userFound.id, userFound.name, userFound.email);
    res
      .cookie("x-auth-token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "lax",
        maxAge: 1000 * 60 * 60,
      })
      .status(201)
      .json({
        id: userFound.id,
        email: userFound.email,
        name: userFound.name,
      });
  }),
);

export default router;
