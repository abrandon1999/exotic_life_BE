import express, {} from "express";
const app = express();
app.use(express.json());
app.get("/", (req, res) => {
    res.send(`<h1>Hello Express</h1>`);
});
app.post("/", (req, res) => {
    const user = {
        name: req.body.name,
        email: req.body.email,
        password: req.body.password,
    };
    res.json(user);
});
const port = process.env.PORT || 3000;
const env = process.env.Node_ENV || "development";
app.listen(port, () => {
    console.log(`Server is running in ${env} Environment`);
    console.log(`Server is running on Port ${port}`);
});
//# sourceMappingURL=index.js.map