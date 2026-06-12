import express, { type Request, type Response } from "express";

const app = express();

app.get("/", (req: Request, res: Response) => {
  res.send(`<h1>Hello Express</h1>`);
});

const port = process.env.PORT || 3000;
const env = process.env.Node_ENV || "development";
app.listen(port, () => {
  console.log(`Server is running in ${env} Environment`);
  console.log(`Server is running on Port ${port}`);
});
