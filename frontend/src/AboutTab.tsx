import React from "react";
import "./AboutTab.css";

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

export default AboutTab;
