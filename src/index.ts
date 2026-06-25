import express, { type Request, type Response } from "express";
import fs from "node:fs";
import https from "node:https";
import path from "node:path";
import registerRouter from "./routes/register.js";
import loginRouter from "./routes/login.js";
import profileRouter from "./routes/profile.js";
import authRouter from "./routes/auth.js";
import postRouter from "./routes/post.js";
//import uploadRouter from "./routes/upload.js";
import cors from "cors";
import "dotenv/config";
import cookieParser from "cookie-parser";

const app = express();
app.use(
  cors({
    origin: process.env.WEB_SERVER_URL as string,
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());
app.use("/api/register", registerRouter);
app.use("/api/login", loginRouter);
app.use("/api/auth", authRouter);
app.use("/api/profile", profileRouter);
app.use("/api/post", postRouter);
app.use("/uploads", express.static("uploads"));
//app.use("/api/upload", uploadRouter);
app.get("/", (_req: Request, res: Response) => {
  res.send(`<h1>Hello Express</h1>`);
});

//--------------Server Operation----------------------------//
const port = process.env.PORT || 3000;
const env = process.env.Node_ENV || "development";
const httpsOptions = {
  key: fs.readFileSync(path.resolve(process.cwd(), "certs/localhost-key.pem")),
  cert: fs.readFileSync(path.resolve(process.cwd(), "certs/localhost.pem")),
};

https.createServer(httpsOptions, app).listen(port, () => {
  console.log(`Server is running in ${env} Environment`);
  console.log(`Server is running on https://localhost:${port}`);
});
