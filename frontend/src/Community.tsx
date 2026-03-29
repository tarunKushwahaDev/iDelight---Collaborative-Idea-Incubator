import React, { useEffect, useState } from "react";

interface CommunityProps {
  user: { name: string; email: string };
  apiBaseUrl: string;
}

interface Member {
  name: string;
  email: string;
  role: string;
}

const Community: React.FC<CommunityProps> = ({ user, apiBaseUrl }) => {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${apiBaseUrl}/api/community/members`)
      .then(res => res.json())
      .then(data => setMembers(data.members || []))
      .finally(() => setLoading(false));
  }, [apiBaseUrl]);

  return (
    <div>
      <h3>Community Members</h3>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {members.map(m => (
            <li key={m.email}>
              <strong>{m.name}</strong> ({m.role})
            </li>
          ))}
        </ul>
      )}
      <p style={{ marginTop: 16, fontStyle: "italic", color: "#888" }}>
        Connect with mentors, investors, and fellow entrepreneurs to grow together!
      </p>
    </div>
  );
};

export default Community;
