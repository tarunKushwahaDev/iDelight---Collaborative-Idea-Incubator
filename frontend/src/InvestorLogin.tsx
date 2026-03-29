import React, { useState } from "react";
import "./InvestorLogin.css"; // Optional: for custom styles

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

interface InvestorLoginProps {
  onLogin: (user: any) => void;
  onShowRegister: () => void;
}

const InvestorLogin: React.FC<InvestorLoginProps> = ({ onLogin, onShowRegister }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: "investor", email, password }),
      });
      const data = await response.json();
      if (response.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        onLogin(data.user);
      } else {
        setError(data.message || "Login failed. Please try again.");
      }
    } catch {
      setError("Server error. Please try again later.");
    }
    setLoading(false);
  };

  return (
    <div className="investor-login-form">
      <h2>Investor Login</h2>
      <form onSubmit={handleLogin} autoComplete="off">
        <div className="input-group">
          <label htmlFor="investor-email">Email</label>
          <input
            id="investor-email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            autoComplete="username"
            disabled={loading}
            required
          />
        </div>
        <div className="input-group">
          <label htmlFor="investor-password">Password</label>
          <div className="password-wrapper">
            <input
              id="investor-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoComplete="current-password"
              disabled={loading}
              required
            />
            <button
              type="button"
              className="show-hide"
              onClick={() => setShowPassword(prev => !prev)}
              tabIndex={-1}
              disabled={loading}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>
        <div className="forgot-register">
          <a href="/forgot-password">Forgot Password?</a>
          <span> | </span>
          <a
            href="#"
            onClick={e => {
              e.preventDefault();
              onShowRegister();
            }}
          >
            New Investor? Register here
          </a>
        </div>
        {error && <div className="error">{error}</div>}
        <button type="submit" className="login-btn" disabled={loading}>
          {loading ? "Logging in..." : "Login as Investor"}
        </button>
      </form>
      <div className="social-login">
        <p>Or login with:</p>
        <button className="social-btn google" type="button">Google</button>
        <button className="social-btn linkedin" type="button">LinkedIn</button>
      </div>
    </div>
  );
};

export default InvestorLogin;
