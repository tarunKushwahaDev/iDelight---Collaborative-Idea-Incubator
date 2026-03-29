import React, { useState, useEffect, ReactNode } from "react";
import { AppBar, Tabs, Tab, Box, Typography, Paper, Container } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import SearchIcon from "@mui/icons-material/Search";
import ListAltIcon from "@mui/icons-material/ListAlt";
import GroupIcon from "@mui/icons-material/Group";
import Community from "./Community";
import Matches from "./Matches";
import Progress from "./Progress";
import Marketplace from "./Marketplace";
import StarIcon from "@mui/icons-material/Star";
import TimelineIcon from "@mui/icons-material/Timeline";
import StoreIcon from "@mui/icons-material/Store";

interface Startup {
  _id: string;
  name: string;
  sector: string;
  description: string;
}

interface Investment {
  _id: string;
  startup: string;
  amount: number;
  date: string;
}

interface Idea {
  _id: string;
  title: string;
  category: string;
  problem: string;
  solution: string;
  budget: number;
  author: string;
  email?: string; // Add this if you store entrepreneur's email in the idea
}

interface InvestorDashboardProps {
  user: { name: string; email: string };
  apiBaseUrl: string;
  onLogout: () => void;
}

interface TabPanelProps {
  children?: ReactNode;
  value: number;
  index: number;
  [key: string]: any;
}

function TabPanel({ children, value, index, ...other }: TabPanelProps) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`dashboard-tabpanel-${index}`}
      aria-labelledby={`dashboard-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

const InvestorDashboard: React.FC<InvestorDashboardProps> = ({ user, apiBaseUrl, onLogout }) => {
  const [tabValue, setTabValue] = useState<number>(0);
  const [startups, setStartups] = useState<Startup[]>([]);
  const [investments, setInvestments] = useState<Investment[]>([]);
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [loadingStartups, setLoadingStartups] = useState<boolean>(false);
  const [loadingInvestments, setLoadingInvestments] = useState<boolean>(false);
  const [loadingIdeas, setLoadingIdeas] = useState<boolean>(false);
  const [interestedLoading, setInterestedLoading] = useState<string | null>(null);

  // Fetch all startups and ideas
  useEffect(() => {
    if (tabValue === 1) {
      setLoadingStartups(true);
      setLoadingIdeas(true);

      fetch(`${apiBaseUrl}/api/startups`)
        .then(res => res.json())
        .then(data => setStartups(data.startups || []))
        .catch(() => setStartups([]))
        .finally(() => setLoadingStartups(false));

      fetch(`${apiBaseUrl}/api/ideas`)
        .then(res => res.json())
        .then(data => setIdeas(data || []))
        .catch(() => setIdeas([]))
        .finally(() => setLoadingIdeas(false));
    }
  }, [tabValue, apiBaseUrl]);

  // Fetch investments
  useEffect(() => {
    if (tabValue === 2) {
      setLoadingInvestments(true);
      fetch(`${apiBaseUrl}/api/investor/investments?email=${encodeURIComponent(user.email)}`)
        .then(res => res.json())
        .then(data => setInvestments(data.investments || []))
        .catch(() => setInvestments([]))
        .finally(() => setLoadingInvestments(false));
    }
  }, [tabValue, apiBaseUrl, user.email]);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  // Handler for "Interested" button
  const handleInterested = async (idea: Idea) => {
    if (!idea.email) {
      alert("Entrepreneur's email not available for this idea.");
      return;
    }
    setInterestedLoading(idea._id);
    try {
      const res = await fetch(`${apiBaseUrl}/api/interested`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ideaId: idea._id,
          investorName: user.name,
          investorEmail: user.email,
          entrepreneurEmail: idea.email,
        }),
      });
      const data = await res.json();
      alert(data.message || "Interest sent to entrepreneur!");
    } catch (err) {
      alert("Failed to send interest.");
    } finally {
      setInterestedLoading(null);
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <AppBar position="static">
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          aria-label="investor dashboard tabs"
          variant="scrollable"
          scrollButtons="auto"
          textColor="inherit"
          TabIndicatorProps={{ style: { background: "#FFD600" } }}
        >
          <Tab
            icon={<DashboardIcon />}
            label="OVERVIEW"
            sx={{
              color: "#fff",
              '&.Mui-selected': {
                color: "#222",
                background: "#FFD600",
              }
            }}
          />
          <Tab
            icon={<SearchIcon />}
            label="Discover Startups"
            sx={{
              color: "#fff",
              '&.Mui-selected': {
                color: "#222",
                background: "#FFD600",
              }
            }}
          />
          <Tab
            icon={<ListAltIcon />}
            label="My Investments"
            sx={{
              color: "#fff",
              '&.Mui-selected': {
                color: "#222",
                background: "#FFD600",
              }
            }}
          />
          <Tab icon={<GroupIcon />} label="Community" sx={{ color: "#fff", '&.Mui-selected': { color: "#222", background: "#FFD600" } }} />
          <Tab icon={<StarIcon />} label="Matches" sx={{ color: "#fff", '&.Mui-selected': { color: "#222", background: "#FFD600" } }} />
          <Tab icon={<TimelineIcon />} label="Progress" sx={{ color: "#fff", '&.Mui-selected': { color: "#222", background: "#FFD600" } }} />
          <Tab icon={<StoreIcon />} label="Marketplace" sx={{ color: "#fff", '&.Mui-selected': { color: "#222", background: "#FFD600" } }} />
        </Tabs>
      </AppBar>
      <Container sx={{ mt: 4, mb: 4, flex: 1 }}>
        <Paper elevation={3}>
          <TabPanel value={tabValue} index={0}>
            <Typography variant="h5" gutterBottom>Welcome, {user.name}!</Typography>
            <Typography>Use the tabs above to discover startups or track your investments.</Typography>
            <Box sx={{ mt: 2 }}>
              <button onClick={onLogout} style={{ padding: "10px 20px", background: "#fff", color: "#222", border: "none", borderRadius: 6, cursor: "pointer" }}>
                Logout
              </button>
            </Box>
          </TabPanel>
          <TabPanel value={tabValue} index={1}>
            <Typography variant="h6" gutterBottom>Discover Startups</Typography>
            {loadingStartups ? (
              <Typography>Loading...</Typography>
            ) : startups.length === 0 ? (
              <Typography>No startups found.</Typography>
            ) : (
              <ul>
                {startups.map(startup => (
                  <li key={startup._id}>
                    <strong>{startup.name}</strong> — <em>{startup.sector}</em>
                    <div>{startup.description}</div>
                  </li>
                ))}
              </ul>
            )}
            {/* --- Idea Submissions Section --- */}
            <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>Idea Submissions</Typography>
            {loadingIdeas ? (
              <Typography>Loading...</Typography>
            ) : ideas.length === 0 ? (
              <Typography>No idea submissions found.</Typography>
            ) : (
              <ul>
                {ideas.map(idea => (
                  <li key={idea._id} style={{ marginBottom: 16 }}>
                    <strong>{idea.title}</strong> — <em>{idea.category}</em>
                    <div><b>Problem:</b> {idea.problem}</div>
                    <div><b>Solution:</b> {idea.solution}</div>
                    <div><b>Budget:</b> ₹{idea.budget}</div>
                    <div><b>By:</b> {idea.author}</div>
                    <button
                      style={{
                        marginTop: 8,
                        background: "#FFD600",
                        color: "#222",
                        border: "none",
                        borderRadius: 4,
                        padding: "6px 16px",
                        cursor: "pointer",
                        opacity: interestedLoading === idea._id ? 0.6 : 1
                      }}
                      onClick={() => handleInterested(idea)}
                      disabled={interestedLoading === idea._id}
                    >
                      {interestedLoading === idea._id ? "Sending..." : "Interested"}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </TabPanel>
          <TabPanel value={tabValue} index={2}>
            <Typography variant="h6" gutterBottom>My Investments</Typography>
            {loadingInvestments ? (
              <Typography>Loading...</Typography>
            ) : investments.length === 0 ? (
              <Typography>No investments found.</Typography>
            ) : (
              <ul>
                {investments.map(inv => (
                  <li key={inv._id}>
                    Invested <strong>₹{inv.amount.toLocaleString()}</strong> in <strong>{inv.startup}</strong> on {inv.date}
                  </li>
                ))}
              </ul>
            )}
          </TabPanel>
          <TabPanel value={tabValue} index={3}>
            <Community user={user} apiBaseUrl={apiBaseUrl} />
          </TabPanel>
          <TabPanel value={tabValue} index={4}>
            <Matches user={user} apiBaseUrl={apiBaseUrl} />
          </TabPanel>
          <TabPanel value={tabValue} index={5}>
            <Progress user={user} apiBaseUrl={apiBaseUrl} />
          </TabPanel>
          <TabPanel value={tabValue} index={6}>
            <Marketplace apiBaseUrl={apiBaseUrl} />
          </TabPanel>
        </Paper>
      </Container>
    </Box>
  );
};

export default InvestorDashboard;
