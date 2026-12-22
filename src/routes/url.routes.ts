import { Router } from "express";
import { createUrlController, getOriginalController } from "../controllers/url.controller.js";

const router = Router();

router.post("/api/urls", createUrlController);
router.get("/:shortCode", getOriginalController);


export default router;