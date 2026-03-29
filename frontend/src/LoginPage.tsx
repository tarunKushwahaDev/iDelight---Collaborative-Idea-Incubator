import React, { useState, useEffect } from "react";
import "./LoginPage.css";
import "./FeaturesTab.css";
import "./ContactTab.css";
import "./AboutTab.css";
import Dashboard from "./Dashboard";
import IdeaSubmission from "./IdeaSubmission";
import InvestorLogin from "./InvestorLogin"; 
import InvestorDashboard from "./InvestorDashboard";
// Adjust path if in components/investor/

// FeaturesTab component
const features = [
  {
    title: "AI-powered Idea Analysis and Feedback",
    description: "Leverage advanced AI to analyze your ideas and receive actionable, intelligent feedback instantly."
  },
  {
    title: "Community-driven Collaboration and Networking",
    description: "Connect and collaborate with a vibrant community of innovators, entrepreneurs, and investors."
  },
  {
    title: "Mentor and Investor Matching",
    description: "Get matched with the right mentors and investors to accelerate your journey."
  },
  {
    title: "Progress Tracking and Analytics Dashboards",
    description: "Monitor your startup’s growth and milestones with intuitive analytics dashboards."
  },
  {
    title: "Resource Marketplaces and Support Services",
    description: "Access a curated marketplace for essential resources and professional support."
  },
  {
    title: "Secure, Scalable, and Customizable Environments",
    description: "Build and grow in a platform that is secure, scalable, and tailored to your needs."
  }
];

const FeaturesTab: React.FC = () => (
  <div className="features-tab">
    <h2>Platform Features</h2>
    <ul className="features-list">
      {features.map((feature, idx) => (
        <li key={idx} className="feature-item">
          <h3>{feature.title}</h3>
          <p>{feature.description}</p>
        </li>
      ))}
    </ul>
  </div>
);

// AboutTab component
const AboutTab: React.FC = () => (
  <div className="about-tab">
    <h2>About IdeLight</h2>
    <p>
      <strong>IdeLight</strong> is a next-generation platform designed to empower both entrepreneurs and investors. Our goal is to break down the barriers that prevent great ideas from becoming successful ventures. By leveraging advanced AI, a supportive community, and smart matchmaking, IdeLight helps innovators validate, refine, and launch their startups while giving investors direct access to promising opportunities.
    </p>
    <ul>
      <li><strong>AI-Powered Feedback:</strong> Instantly analyze and improve your ideas with actionable insights.</li>
      <li><strong>Community Collaboration:</strong> Connect with mentors, investors, and fellow entrepreneurs to grow together.</li>
      <li><strong>Smart Matching:</strong> Our platform intelligently matches startups with the right investors and resources.</li>
      <li><strong>Progress Tracking:</strong> Visualize your journey with analytics and milestone dashboards.</li>
      <li><strong>Resource Marketplace:</strong> Access tools, services, and support tailored for startup growth.</li>
    </ul>
    <p>
      Whether you’re dreaming up your first startup or looking to invest in the next big thing, IdeLight is your launchpad for innovation and success.
    </p>
  </div>
);

// ContactTab component
const ContactTab: React.FC = () => (
  <div className="contact-tab">
    <h2>Contact Developer</h2>
    <ul className="contact-list">
      <li><strong>Name:</strong> Tarun Kushwaha</li>
      <li>
        <strong>Phone:</strong> <a href="tel:+918819806319">+91-8819806319</a>
      </li>
      <li>
        <strong>Email:</strong> <a href="mailto:23ec10ta141@mitsgwl.ac.in">23ec10ta141@mitsgwl.ac.in</a>
      </li>
      <li>
        <strong>Education:</strong> 3rd Year Electronics Engineering Student at Madhav Institute of Technology and Science
      </li>
    </ul>
    <div className="contact-footer">
      <span>Feel free to reach out for any queries or collaboration!</span>
    </div>
  </div>
);

// RegisterForm component (inline for simplicity)
const RegisterForm: React.FC<{
  onBackToLogin: () => void;
  defaultRole: "investor" | "entrepreneur";
}> = ({ onBackToLogin, defaultRole }) => {
  const [role, setRole] = useState<"investor" | "entrepreneur">(defaultRole);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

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
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, name, email, password }),
      });
      const data = await response.json();
      if (response.ok) {
        setSuccess(true);
      } else {
        setError(data.message || "Registration failed.");
      }
    } catch (err) {
      setError("Server error. Please try again later.");
    }
    setLoading(false);
  };

  if (success) {
    return (
      <div className="login-container">
        <h2>Registration Successful!</h2>
        <p>You can now log in with your new account.</p>
        <button className="login-btn" onClick={onBackToLogin}>Back to Login</button>
      </div>
    );
  }

  return (
    <div className="login-container">
      <div className="login-tabs">
        <button
          className={role === "investor" ? "active" : ""}
          onClick={() => setRole("investor")}
          type="button"
        >
          Investor
        </button>
        <button
          className={role === "entrepreneur" ? "active" : ""}
          onClick={() => setRole("entrepreneur")}
          type="button"
        >
          Entrepreneur
        </button>
      </div>
      <form className="login-form" onSubmit={handleSubmit} autoComplete="off">
        <h2>Register as {role.charAt(0).toUpperCase() + role.slice(1)}</h2>
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={e => setName(e.target.value)}
          disabled={loading}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          disabled={loading}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          disabled={loading}
        />
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={e => setConfirmPassword(e.target.value)}
          disabled={loading}
        />
        {error && <div className="error">{error}</div>}
        <button className="login-btn" type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
        <button type="button" className="login-btn" style={{background: "#fff", color: "#1976d2"}} onClick={onBackToLogin} disabled={loading}>
          Back to Login
        </button>
      </form>
    </div>
  );
};

// TaskBar component
type TabType = "home" | "features" | "about" | "contact";
interface TaskBarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}
const TaskBar: React.FC<TaskBarProps> = ({ activeTab, setActiveTab }) => (
  <nav className="taskbar">
    <div className="logo">IdeLight</div>
    <ul className="nav-links">
      <li>
        <button
          className={activeTab === "home" ? "active" : ""}
          onClick={() => setActiveTab("home")}
        >
          Home
        </button>
      </li>
      <li>
        <button
          className={activeTab === "features" ? "active" : ""}
          onClick={() => setActiveTab("features")}
        >
          Features
        </button>
      </li>
      <li>
        <button
          className={activeTab === "about" ? "active" : ""}
          onClick={() => setActiveTab("about")}
        >
          About
        </button>
      </li>
      <li>
        <button
          className={activeTab === "contact" ? "active" : ""}
          onClick={() => setActiveTab("contact")}
        >
          Contact
        </button>
      </li>
    </ul>
    <div className="nav-actions">
      <a href="#" className="nav-btn">Sign Up</a>
    </div>
  </nav>
);

// Background content
const BackgroundContent: React.FC = () => (
  <div className="background-content">
    <div className="welcome-text">
      <h1>Welcome to IdeLight</h1>
      <p>
        Where Investors and Entrepreneurs Connect to Build the Future.
      </p>
      <div className="problem-description">
        <p>
          In today's fast-paced world, countless innovative ideas never see the light of day due to a lack of access to the right resources, mentorship, and funding. Entrepreneurs often struggle to validate their concepts, connect with investors, and build a supportive network, while investors face challenges in discovering promising startups and assessing their true potential.
        </p>
        <p>
          <strong>IdeLight bridges this gap</strong> by providing a dynamic platform where innovators can showcase their ideas, receive AI-powered feedback, and connect with a vibrant community of investors, mentors, and fellow entrepreneurs. Our mission is to empower visionaries, foster meaningful collaborations, and turn groundbreaking ideas into reality.
        </p>
      </div>
    </div>
    <img
      src="https://undraw.co/api/illustrations/3b8e1b6a-7c3e-4c5d-b6f7-3e8a9c1e3e3e"
      alt="Innovation"
      className="bg-illustration"
    />
  </div>
);

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const LoginPage: React.FC = () => {
  const [role, setRole] = useState<"investor" | "entrepreneur">("investor");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<TabType>("home");
  const [showRegister, setShowRegister] = useState<boolean>(false);
  const [user, setUser] = useState<any>(null);
  const [showIdeaSubmission, setShowIdeaSubmission] = useState<boolean>(false);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter both email/phone and password.");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        setUser(data.user);
      } else {
        setError(data.message || "Login failed. Please try again.");
      }
    } catch (err) {
      setError("Server error. Please try again later.");
    }
    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setEmail("");
    setPassword("");
    setError("");
    setShowRegister(false);
    setActiveTab("home");
    setShowIdeaSubmission(false);
  };

  return (
    <div className="login-bg">
      <TaskBar activeTab={activeTab} setActiveTab={tab => { setActiveTab(tab); setShowRegister(false); setShowIdeaSubmission(false); }} />
      <div className="main-content">
        {user ? (
  showIdeaSubmission ? (
    <IdeaSubmission
      user={user}
      onBack={() => setShowIdeaSubmission(false)}
      apiBaseUrl={API_BASE_URL}
      onIdeaSubmitted={() => {
        setShowIdeaSubmission(false);
      }}
    />
  ) : user.role === "investor" ? (
    <InvestorDashboard
      user={user}
      apiBaseUrl={API_BASE_URL}
      onLogout={handleLogout}
    />
  ) : (
    <Dashboard
      user={user}
      apiBaseUrl={API_BASE_URL}
      onLogout={handleLogout}
      onSubmitIdea={() => setShowIdeaSubmission(true)}
    />
  )
) : activeTab === "home" ? (
  // ...rest of your login code

          <>
            <BackgroundContent />
            <div className="login-outer">
              {showRegister ? (
                <RegisterForm
                  onBackToLogin={() => setShowRegister(false)}
                  defaultRole={role}
                />
              ) : (
                <div className="login-container">
                  <div className="login-tabs">
                    <button
                      className={role === "investor" ? "active" : ""}
                      onClick={() => setRole("investor")}
                      type="button"
                    >
                      Investor
                    </button>
                    <button
                      className={role === "entrepreneur" ? "active" : ""}
                      onClick={() => setRole("entrepreneur")}
                      type="button"
                    >
                      Entrepreneur
                    </button>
                  </div>
                  <div className="login-form">
  <h2>
    {role === "investor" ? "Investor Login" : "Entrepreneur Login"}
  </h2>
  <form onSubmit={handleLogin} autoComplete="off">
    <input
      type="text"
      placeholder="Email or Phone"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      autoComplete="username"
      disabled={loading}
    />
    <div className="password-field">
      <input
        type={showPassword ? "text" : "password"}
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        autoComplete="current-password"
        disabled={loading}
      />
      <button
        type="button"
        className="show-hide"
        onClick={() => setShowPassword((prev) => !prev)}
        tabIndex={-1}
        disabled={loading}
      >
        {showPassword ? "Hide" : "Show"}
      </button>
    </div>
    <div className="forgot-register">
      <a href="/forgot-password">Forgot Password?</a>
      <span> | </span>
      <a
        href="#"
        onClick={e => {
          e.preventDefault();
          setShowRegister(true);
        }}
      >
        New {role === "investor" ? "Investor" : "Entrepreneur"}? Register here
      </a>
    </div>
    {error && <div className="error">{error}</div>}
    <button type="submit" className="login-btn" disabled={loading}>
      {loading
        ? "Logging in..."
        : `Login as ${role.charAt(0).toUpperCase() + role.slice(1)}`}
    </button>
  </form>
  <div className="social-login">
    <p>Or login with:</p>
    <button className="social-btn google" type="button">Google</button>
    {role === "investor" && (
      <button className="social-btn linkedin" type="button">LinkedIn</button>
    )}
    {role === "entrepreneur" && (
      <button className="social-btn facebook" type="button">Facebook</button>
    )}
  </div>
</div>

                </div>
              )}
            </div>
          </>
        ) : activeTab === "features" ? (
          <FeaturesTab />
        ) : activeTab === "about" ? (
          <AboutTab />
        ) : activeTab === "contact" ? (
          <ContactTab />
        ) : null}
      </div>
    </div>
  );
};

export default LoginPage;
