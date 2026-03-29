import React, { useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const InvestorRegister: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name || !email || !password || !confirmPassword) {
      setError("All fields are required.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role: "investor" }),
      });
      const data = await res.json();
      if (res.ok) setSuccess(true);
      else setError(data.message || "Registration failed.");
    } catch {
      setError("Server error. Please try again later.");
    }
  };

  if (success) return (
    <div>
      <h2>Registration Successful!</h2>
      <button onClick={onBack}>Back to Login</button>
    </div>
  );

  return (
    <form onSubmit={handleSubmit}>
      <h2>Investor Registration</h2>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
      <input type="password" placeholder="Confirm Password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
      {error && <div style={{ color: "red" }}>{error}</div>}
      <button type="submit">Register</button>
      <button type="button" onClick={onBack}>Back</button>
    </form>
  );
};

export default InvestorRegister;
