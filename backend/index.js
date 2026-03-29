app.post('/api/ideas/submit', async (req, res) => {
  try {
    const { title, category, problem, solution, audience, budget, author, email } = req.body;
    // For now, just log and respond for testing
    console.log('Received idea:', req.body);

    // You can add email sending or database logic here

    res.json({ message: "Idea received!" });
  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({ message: "Submission failed." });
  }
});

app.use(express.json());

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Nodemailer transporter setup
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// --- AI Analysis Route ---
app.post('/api/ideas/analyze', async (req, res) => {
  const { title, category, problem, solution, audience, budget } = req.body;

  if (!title || !category || !problem || !solution || !audience || !budget) {
    return res.status(400).json({ error: "All fields are required for analysis." });
  }

  const prompt = `
Please provide a business analysis for this startup idea:

Title: ${title}
Category: ${category}
Problem: ${problem}
Solution: ${solution}
Audience: ${audience}
Budget: ₹${budget}

---
1. Market Potential:
2. Target Audience Insights:
3. Key Challenges:
4. SWOT Analysis:
5. Actionable Feedback:
`;

  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-4',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 500,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        },
      }
    );
    const analysis = response.data.choices[0].message.content;
    res.json({ analysis });
  } catch (err) {
    console.error('AI analysis error:', err.response?.data || err.message);
    res.status(500).json({ error: "AI analysis failed" });
  }
});

// --- Idea Submission Route (with confirmation email) ---
app.post('/api/ideas/submit', async (req, res) => {
  try {
    const { title, category, problem, solution, audience, budget, author, email } = req.body;

    if (!title || !category || !problem || !solution || !audience || !budget || !author || !email) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // Here you would save the idea to your database.
    console.log('New idea submitted:', req.body);

    // Send confirmation email
    const mailOptions = {
      from: `"IdeLight" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Your idea submission to IdeLight is confirmed',
      html: `
        <h2>Thank you, ${author}!</h2>
        <p>Your idea "<strong>${title}</strong>" has been submitted to IdeLight.</p>
        <p>
          <b>Category:</b> ${category}<br>
          <b>Problem:</b> ${problem}<br>
          <b>Solution:</b> ${solution}<br>
          <b>Target Audience:</b> ${audience}<br>
          <b>Estimated Budget:</b> ₹${budget}
        </p>
        <p>We appreciate your contribution and will review your idea soon.</p>
        <br>
        <em>— The IdeLight Team</em>
      `
    };

    await transporter.sendMail(mailOptions);

    res.json({ message: "Idea submitted and confirmation email sent!" });
  } catch (err) {
    console.error('Email error:', err);
    res.status(500).json({ message: "Submission failed or email could not be sent." });
  }
});

app.get('/', (req, res) => {
  res.send('IdeLight backend is running!');
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
