import express from "express";
import Idea from "../models/Idea.js"; // Make sure your model is also ESM!

const router = express.Router();

// POST /api/ideas/submit
router.post('/submit', async (req, res) => {
  try {
    const { title, category, problem, solution, audience, budget, author, email } = req.body;
    if (!title || !category || !problem || !solution || !audience || !budget || !author || !email) {
      return res.status(400).json({ message: "All fields are required." });
    }
    // Save to MongoDB
    const idea = new Idea({
      title,
      category,
      problem,
      solution,
      audience,
      budget,
      author,
      email
    });
    await idea.save();
    res.status(201).json({ message: "Idea submitted successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

// GET /api/ideas?email=... to fetch user's ideas or all ideas
router.get('/', async (req, res) => {
  try {
    const { email } = req.query;
    const filter = email ? { email } : {};
    const ideas = await Idea.find(filter).sort({ createdAt: -1 });
    res.json(ideas);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

export default router;
