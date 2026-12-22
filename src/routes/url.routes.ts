import { Router } from "express";
import { createUrlLimiter } from "../middleware/rate-limit.middleware.js";

import { createUrlController, getOriginalController } from "../controllers/url.controller.js";

const router = Router();

router.post("/api/urls", createUrlLimiter, createUrlController);
router.get("/:shortCode", getOriginalController);


export default router;