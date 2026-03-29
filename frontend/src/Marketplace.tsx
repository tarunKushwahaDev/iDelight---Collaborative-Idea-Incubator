import React, { useEffect, useState } from "react";

interface MarketplaceProps {
  apiBaseUrl: string;
}

const Marketplace: React.FC<MarketplaceProps> = ({ apiBaseUrl }) => {
  const [resources, setResources] = useState<any[]>([]);

  useEffect(() => {
    fetch(`${apiBaseUrl}/api/marketplace/resources`)
      .then(res => res.json())
      .then(data => setResources(data.resources || []));
  }, [apiBaseUrl]);

  return (
    <div>
      <h3>Resource Marketplace</h3>
      <ul>
        {resources.map(r => (
          <li key={r.id}>
            <strong>{r.name}</strong> - {r.type}
            <div>{r.description}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Marketplace;
