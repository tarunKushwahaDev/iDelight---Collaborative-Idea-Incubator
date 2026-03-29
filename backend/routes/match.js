import express from "express";
import MatchRequest from "../models/MatchRequest.js";
const router = express.Router();

// Judge sends match request
router.post("/", async (req, res) => {
  const { ideaId, judgeId, entrepreneurId } = req.body;
  try {
    const match = new MatchRequest({ ideaId, judgeId, entrepreneurId, status: "pending" });
    await match.save();
    res.status(201).json({ message: "Match request sent." });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
