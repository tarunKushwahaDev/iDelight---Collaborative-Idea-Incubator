import React, { useEffect, useState } from "react";

interface MatchesProps {
  user: { email: string };
  apiBaseUrl: string;
}

const Matches: React.FC<MatchesProps> = ({ user, apiBaseUrl }) => {
  const [matches, setMatches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${apiBaseUrl}/api/matches?email=${encodeURIComponent(user.email)}`)
      .then(res => res.json())
      .then(data => setMatches(data.matches || []))
      .finally(() => setLoading(false));
  }, [apiBaseUrl, user.email]);

  return (
    <div>
      <h3>Your Matches</h3>
      {loading ? <p>Loading...</p> : (
        <ul>
          {matches.map(m => (
            <li key={m.id}>{m.name} ({m.role})</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Matches;

