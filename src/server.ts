
import "dotenv/config";

import express from "express";
import urlRouter from "./routes/url.routes.js";
import "./config/database.js";



const app = express();

app.use(express.json());
app.use("/", urlRouter);

const PORT = 3000;
console.log(process.env.BASE_URL);

app.get("/", (req, res) => {
    res.json({
        message: "URL Shortener API is running!"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    
});


