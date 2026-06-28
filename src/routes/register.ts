import express, { type Request, type Response } from "express";
import { prisma } from "../lib/prismaClient.js";
import { hashPassword } from "../lib/hashingPassword.js";
import generateToken from "../lib/generateToken.js";
import { z } from "zod";
import bodyValidate from "../middleware/bodyValidate.js";
import asyncMiddleware from "../middleware/async.js";

const endPoint = "/";
const router = express.Router();
const registerSchema = z
  .object({
    name: z.string().min(1).max(255),
    email: z.email(),
    password: z.string().min(5).max(255),
  })
  .strict();
type RegisterBody = z.infer<typeof registerSchema>;

router.post(
  endPoint,
  bodyValidate(registerSchema),
  asyncMiddleware(async (req: Request<{}, {}, RegisterBody>, res: Response) => {
    //At this point, the req.body is validated using middleware
    const user = req.body;

    // verify user existence
    const userFound = await prisma.user.findFirst({
      where: { email: user.email },
    });
    if (userFound) return res.status(400).send("User already register..."); //FIXME: security issue? TMI, use a generic message

    //At this point, the user is not in the system

    const hashedPassword = await hashPassword(user.password);
    //Store the User in the database
    const createdUser = await prisma.user.create({
      data: {
        email: user.email,
        name: user.name,
        password: hashedPassword,
      },
    });
    //Create User Profile
    await prisma.profile.create({
      data: {
        userId: createdUser.id,
      },
    });
    //Generate User Token
    const token = generateToken(
      createdUser.id,
      createdUser.name,
      createdUser.email,
    );

    res
      .cookie("x-auth-token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "lax",
        maxAge: 1000 * 60 * 60,
      })
      .status(201)
      .json({
        id: createdUser.id,
        email: createdUser.email,
        name: createdUser.name,
      });
  }),
);

export default router;
