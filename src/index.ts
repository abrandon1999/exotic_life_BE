import express, { type Request, type Response } from "express";
import { z } from "zod";

const app = express();

app.use(express.json());

const registerSchema = z
  .object({
    name: z.string().min(1).max(255),
    email: z.email(),
    password: z.string().min(5).max(255),
  })
  .strict();

app.get("/", (req: Request, res: Response) => {
  res.send(`<h1>Hello Express</h1>`);
});

app.post("/api/register", (req: Request, res: Response) => {
  const result = registerSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json(result.error.flatten());
  }

  const user = result.data;

  console.log(user);
  res.status(201).json(user);
});

//--------------Server Operation----------------------------//
const port = process.env.PORT || 3000;
const env = process.env.Node_ENV || "development";
app.listen(port, () => {
  console.log(`Server is running in ${env} Environment`);
  console.log(`Server is running on Port ${port}`);
});
