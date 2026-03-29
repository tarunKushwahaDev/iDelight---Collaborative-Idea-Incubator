import express from "express";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
dotenv.config();

const router = express.Router();

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

router.post("/feedback", async (req, res) => {
  const { title, category, problem, solution, audience, budget } = req.body;

  const prompt = `
You are a startup idea mentor. Give constructive, actionable feedback for the following idea in 250 words:

Title: ${title}
Category: ${category}
Problem: ${problem}
Solution: ${solution}
Audience: ${audience}
Budget: ${budget}

Feedback:
`;

  try {
    const response = await genAI.models.generateContent({
      model: "gemini-2.0-flash-lite",
      contents: [{ role: "user", parts: [{ text: prompt }] }]
    });

    // Extract feedback text from the response
    const feedback = response.candidates?.[0]?.content?.parts?.[0]?.text || "";
    res.json({ feedback });
  } catch (error) {
    console.error("Gemini API error:", error);
    res.status(500).json({ message: "Gemini service error. Please try again later." });
  }
});

export default router;
