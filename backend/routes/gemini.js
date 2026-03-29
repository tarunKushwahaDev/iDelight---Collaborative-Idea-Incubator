import express from "express";
import { generateGeminiContent } from "../controllers/geminiController.js";

const router = express.Router();

router.post("/generate", generateGeminiContent);

export default router;
