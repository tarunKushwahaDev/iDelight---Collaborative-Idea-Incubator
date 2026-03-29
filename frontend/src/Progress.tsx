import React, { useEffect, useState } from "react";

interface ProgressProps {
  user: { email: string };
  apiBaseUrl: string;
}

const Progress: React.FC<ProgressProps> = ({ user, apiBaseUrl }) => {
  const [analytics, setAnalytics] = useState<any>(null);

  useEffect(() => {
    fetch(`${apiBaseUrl}/api/progress?email=${encodeURIComponent(user.email)}`)
      .then(res => res.json())
      .then(data => setAnalytics(data));
  }, [apiBaseUrl, user.email]);

  if (!analytics) return <div>Loading...</div>;

  return (
    <div>
      <h3>Your Progress</h3>
      <p>Ideas Submitted: {analytics.ideasSubmitted}</p>
      <p>Milestones Achieved: {analytics.milestones}</p>
    </div>
  );
};

export default Progress;
