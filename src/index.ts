import express, { type Request, type Response } from "express";
import registerRouter from "./routes/register.js";

const app = express();

app.use(express.json());
app.use("/api/register", registerRouter);

app.get("/", (req: Request, res: Response) => {
  res.send(`<h1>Hello Express</h1>`);
});

app.post("/api/register", async (req: Request, res: Response) => {});

//--------------Server Operation----------------------------//
const port = process.env.PORT || 3000;
const env = process.env.Node_ENV || "development";
app.listen(port, () => {
  console.log(`Server is running in ${env} Environment`);
  console.log(`Server is running on Port ${port}`);
});
