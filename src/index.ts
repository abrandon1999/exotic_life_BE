import express, { type Request, type Response } from "express";
import registerRouter from "./routes/register.js";
import loginRouter from "./routes/login.js";
import cors from "cors";
const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json());
app.use("/api/register", registerRouter);
app.use("/api/login", loginRouter);
app.get("/", (_req: Request, res: Response) => {
  res.send(`<h1>Hello Express</h1>`);
});

//--------------Server Operation----------------------------//
const port = process.env.PORT || 3000;
const env = process.env.Node_ENV || "development";
app.listen(port, () => {
  console.log(`Server is running in ${env} Environment`);
  console.log(`Server is running on Port ${port}`);
});
