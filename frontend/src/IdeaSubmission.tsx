import React, { useState } from "react";
console.log("React version:", React.version);
import CurrencyInput from "react-currency-input-field";
import { FaLightbulb, FaTags, FaUsers, FaMoneyBill } from "react-icons/fa";

interface IdeaSubmissionProps {
  onBack: () => void;
  user: any;
  onIdeaSubmitted: () => void;
  apiBaseUrl: string;
}

const categories = [
  "Technology",
  "Healthcare",
  "Education",
  "Finance",
  "Environment",
  "Consumer",
  "Other"
];

const fieldStyle: React.CSSProperties = {
  marginTop: 4,
  width: "100%",
  padding: 8,
  borderRadius: 6,
  border: "1px solid #ccc",
  fontSize: "1rem",
  boxSizing: "border-box",
  background: "#fff",
  color: "#222"
};

const IdeaSubmission: React.FC<IdeaSubmissionProps> = ({
  onBack,
  user,
  onIdeaSubmitted,
  apiBaseUrl
}) => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [problem, setProblem] = useState("");
  const [solution, setSolution] = useState("");
  const [audience, setAudience] = useState("");
  const [budget, setBudget] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  // AI Feedback hooks
  const [aiFeedback, setAIFeedback] = useState<string | null>(null);
  const [aiLoading, setAILoading] = useState(false);
  const [aiError, setAIError] = useState<string | null>(null);

  // Improved AI Feedback handler
  const handleAIFeedback = async () => {
    setAIFeedback(null);
    setAIError(null);
    setAILoading(true);
    try {
      const response = await fetch(`${apiBaseUrl}/api/ai/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          category,
          problem,
          solution,
          audience,
          budget: Number(budget.replace(/[^0-9.]/g, "")),
        }),
      });

      // Check for HTTP errors
      if (!response.ok) {
        let message = `Error: ${response.status}`;
        try {
          const data = await response.json();
          message = data.message || message;
        } catch {}
        throw new Error(message);
      }

      const data = await response.json();
      setAIFeedback(data.feedback || "No feedback received.");
    } catch (err: any) {
      setAIError(err.message || "Server error. Please try again later.");
    }
    setAILoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!title || !category || !problem || !solution || !audience || !budget) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      const response = await fetch(`${apiBaseUrl}/api/ideas/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          category,
          problem,
          solution,
          audience,
          budget: Number(budget.replace(/[^0-9.]/g, "")),
          author: user.name,
          email: user.email
        })
      });
      const data = await response.json();
      if (response.ok) {
        setSuccess(true);
        setTitle("");
        setCategory("");
        setProblem("");
        setSolution("");
        setAudience("");
        setBudget("");
        onIdeaSubmitted(); // Notify parent to refresh ideas and switch tab
      } else {
        setError(data.message || "Submission failed.");
      }
    } catch (err) {
      setError("Server error. Please try again later.");
    }
  };

  if (success) {
    return (
      <div style={{
        background: "rgba(255,255,255,0.15)",
        borderRadius: 16,
        padding: 36,
        maxWidth: 480,
        margin: "40px auto",
        color: "#222",
        boxShadow: "0 4px 24px rgba(25, 118, 210, 0.13)",
        textAlign: "center"
      }}>
        <h2 style={{color: "#FFD600", marginBottom: 16}}>🎉 Idea Submitted!</h2>
        <p style={{fontSize: "1.1rem", marginBottom: 24}}>
          Thank you, <strong>{user.name}</strong>, for sharing your idea with IdeLight!  
          Our team will review it and get back to you if needed.
        </p>
        <button
          onClick={onBack}
          style={{padding: "12px 24px", fontSize: "1rem", cursor: "pointer"}}
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div style={{
      background: "rgba(255,255,255,0.15)",
      borderRadius: 16,
      padding: 36,
      maxWidth: 480,
      margin: "40px auto",
      color: "#222",
      boxShadow: "0 4px 24px rgba(25, 118, 210, 0.13)"
    }}>
      <h2 style={{display: "flex", alignItems: "center", gap: 8, marginBottom: 24}}>
        <FaLightbulb color="#FFD600" /> Submit Your Idea
      </h2>
      <form onSubmit={handleSubmit} style={{display: "flex", flexDirection: "column", gap: 16}}>
        <label>
          <FaLightbulb /> Idea Title *
          <input
            type="text"
            placeholder="Enter a catchy title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            style={fieldStyle}
          />
        </label>
        <label>
          <FaTags /> Category *
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            style={fieldStyle}
          >
            <option value="">Select category</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </label>
        <label>
          Problem Statement *
          <textarea
            placeholder="What problem does your idea solve?"
            value={problem}
            onChange={e => setProblem(e.target.value)}
            rows={3}
            style={fieldStyle}
          />
        </label>
        <label>
          Solution Overview *
          <textarea
            placeholder="Describe your solution"
            value={solution}
            onChange={e => setSolution(e.target.value)}
            rows={3}
            style={fieldStyle}
          />
        </label>
        <label>
          <FaUsers /> Target Audience *
          <input
            type="text"
            placeholder="Who will benefit from this idea?"
            value={audience}
            onChange={e => setAudience(e.target.value)}
            style={fieldStyle}
          />
        </label>
        <label>
          <FaMoneyBill /> Estimated Budget (₹) *
          <CurrencyInput
            id="budget-input"
            name="budget"
            placeholder="Enter amount in rupees"
            decimalsLimit={2}
            value={budget}
            onValueChange={(value) => setBudget(value || "")}
            prefix="₹"
            groupSeparator=","
            style={fieldStyle}
          />
        </label>
        {error && <div style={{marginTop: 4, color: "red"}}>{error}</div>}

        {/* --- AI Feedback Button and Display --- */}
        <button
          type="button"
          onClick={handleAIFeedback}
          disabled={
            aiLoading ||
            !title ||
            !category ||
            !problem ||
            !solution ||
            !audience ||
            !budget
          }
          style={{
            padding: "12px",
            fontSize: "1rem",
            cursor: "pointer",
            background: "#FFD600",
            color: "#222",
            border: "none",
            borderRadius: 6,
            marginTop: 8,
            marginBottom: 8
          }}
        >
          {aiLoading ? "Analyzing..." : "Get AI Feedback"}
        </button>
        {aiFeedback && (
          <div
            style={{
              background: "#f5f5f5",
              borderRadius: 6,
              padding: 12,
              marginTop: 8,
              color: "#1976d2",
              border: "1px solid #FFD600"
            }}
          >
            <strong>AI Feedback:</strong>
            <p style={{ margin: 0 }}>{aiFeedback}</p>
          </div>
        )}
        {aiError && (
          <div style={{ color: "red", marginTop: 4 }}>{aiError}</div>
        )}
        {/* --- End AI Feedback --- */}

        <button type="submit" style={{padding: "12px", fontSize: "1rem", cursor: "pointer",background: "#fff",
          color: "#1976d2",
          border: "1px solid #1976d2",
          marginTop: 8}}>
          Submit Idea
        </button>
        <button
          type="button"
          onClick={onBack}
          style={{
            padding: "12px",
            fontSize: "1rem",
            cursor: "pointer",
            background: "#fff",
            color: "#1976d2",
            border: "1px solid #1976d2",
            marginTop: 8
          }}
        >
          Back to Dashboard
        </button>
      </form>
    </div>
  );
};

export default IdeaSubmission;
