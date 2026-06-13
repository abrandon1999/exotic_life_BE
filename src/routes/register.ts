import express, { type Request, type Response } from "express";
import { prisma } from "../lib/prismaClient.js";
import { hashPassword } from "../lib/hashingPassword.js";
import jwt from "jsonwebtoken";
import { z } from "zod";
const endPoint = "/";

const router = express.Router();
const registerSchema = z
  .object({
    name: z.string().min(1).max(255),
    email: z.email(),
    password: z.string().min(5).max(255),
  })
  .strict();
router.post(endPoint, async (req: Request, res: Response) => {
  //Validate Request Body
  const validatedReqBody = registerSchema.safeParse(req.body);

  if (!validatedReqBody.success) {
    return res.status(400).json(validatedReqBody.error.flatten());
  }

  const user = validatedReqBody.data;

  // verify user existence
  const userFound = await prisma.user.findFirst({
    where: { email: user.email },
  });
  if (userFound) return res.status(400).send("User already register..."); //FIXME: security issue

  //At this point, the user is not in the system

  const hashedPassword = await hashPassword(user.password);

  const createdUser = await prisma.user.create({
    data: {
      email: user.email,
      name: user.name,
      password: hashedPassword,
    },
  });

  //Generate User Token
  const token = jwt.sign(
    {
      userId: createdUser.id,
      name: createdUser.name,
      email: createdUser.email,
    },
    process.env.JWT_SECRET as string,
    { expiresIn: "1hr" },
  );
  res.status(201).json({ token });
});

export default router;
