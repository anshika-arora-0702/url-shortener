import express from "express";
import cors from "cors";

import urlRouter from "./routes/url.routes.js";
import "./config/database.js";

export const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json({ limit: "10kb" }));

app.get("/", (req, res) => {
    res.json({
        message: "URL Shortener API is running!"
    });
});

app.use("/", urlRouter);
