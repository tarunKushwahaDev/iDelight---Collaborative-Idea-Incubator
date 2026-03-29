// routes/interested.js
import express from "express";
import InterestedRequest from "../models/InterestedRequest.js"; // Create this model as needed

const router = express.Router();

router.post("/", async (req, res) => {
  const { ideaId, investorName, investorEmail, entrepreneurEmail } = req.body;
  try {
    // Save the interested request (customize as needed)
    const request = new InterestedRequest({
      ideaId,
      investorName,
      investorEmail,
      entrepreneurEmail,
      status: "pending",
      createdAt: new Date()
    });
    await request.save();
    res.status(201).json({ message: "Interest sent to entrepreneur!" });
  } catch (err) {
    res.status(500).json({ message: "Server error." });
  }
});

export default router;
