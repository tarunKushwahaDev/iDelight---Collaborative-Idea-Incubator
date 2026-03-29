const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini with your API key
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-pro" });

router.post('/analyze', async (req, res) => {
  const { title, category, problem, solution, audience, budget } = req.body;
  const prompt = `
You are an expert startup analyst. Analyze the following startup idea in detail, considering its strengths, weaknesses, opportunities, and risks. Provide actionable insights.

Title: ${title}
Category: ${category}
Problem: ${problem}
Solution: ${solution}
Audience: ${audience}
Budget: ${budget}

Analysis:
`;

  try {
    const result = await model.generateContent(prompt);
    const analysis = result.response.text();
    res.json({ analysis });
  } catch (err) {
    console.error("Gemini AI analysis error:", err);
    res.status(500).json({ error: "AI analysis failed" });
  }
});

module.exports = router;
