import { rateLimit } from "express-rate-limit";

export const createUrlLimiter = rateLimit({
    windowMs: 60 * 1000, 
    limit: 10,           
    message: {
        message: "Too many URLs created. Please try again after a minute."
    },
    standardHeaders: "draft-8",
    legacyHeaders: false
});