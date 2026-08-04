import { Router } from "express";
import { generateContentController } from "../controllers/gemini.controller.js";

const router = Router();

router.post("/generate", generateContentController);

export default router;