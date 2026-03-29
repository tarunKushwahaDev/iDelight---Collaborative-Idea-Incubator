import React, { useState, useEffect, ReactNode } from "react";
import { AppBar, Tabs, Tab, Box, Typography, Paper, Container } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import ListAltIcon from "@mui/icons-material/ListAlt";
import GroupIcon from "@mui/icons-material/Group";
import IdeaSubmission from "./IdeaSubmission";
import Community from "./Community";
import Matches from "./Matches";
import Progress from "./Progress";
import Marketplace from "./Marketplace";
import StarIcon from "@mui/icons-material/Star";
import TimelineIcon from "@mui/icons-material/Timeline";
import StoreIcon from "@mui/icons-material/Store";


interface Idea {
  _id: string;
  title: string;
  status?: string;
}

interface DashboardProps {
  user: { name: string; email: string };
  apiBaseUrl: string;
  onLogout: () => void;
  onSubmitIdea: () => void;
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

const Dashboard: React.FC<DashboardProps> = ({ user, apiBaseUrl, onLogout }) => {
  const [tabValue, setTabValue] = useState<number>(0);
  const [submittedIdeas, setSubmittedIdeas] = useState<Idea[]>([]);
  const [loadingIdeas, setLoadingIdeas] = useState<boolean>(false);

  const fetchIdeas = () => {
    setLoadingIdeas(true);
    fetch(`${apiBaseUrl}/api/ideas?email=${encodeURIComponent(user.email)}`)
      .then(res => res.json())
      .then(data => setSubmittedIdeas(data))
      .catch(() => setSubmittedIdeas([]))
      .finally(() => setLoadingIdeas(false));
  };

  useEffect(() => {
    if (tabValue === 2) {
      fetchIdeas();
    }
  }, [tabValue, apiBaseUrl, user.email]);

  const handleIdeaSubmitted = () => {
    setTabValue(2);
    fetchIdeas();
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <AppBar position="static">
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          aria-label="dashboard tabs"
          variant="scrollable"
          scrollButtons="auto"
          textColor="inherit"
          TabIndicatorProps={{ style: { background: "#FFD600" } }}
        >
          <Tab icon={<DashboardIcon />} label="OVERVIEW" sx={{ color: "#fff", '&.Mui-selected': { color: "#222", background: "#FFD600" } }} />
          <Tab icon={<AddCircleIcon />} label="Submit Idea" sx={{ color: "#fff", '&.Mui-selected': { color: "#222", background: "#FFD600" } }} />
          <Tab icon={<ListAltIcon />} label="SUBMITTED IDEAS" sx={{ color: "#fff", '&.Mui-selected': { color: "#222", background: "#FFD600" } }} />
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
            <Typography>Use the tabs above to submit new ideas or track your submitted ideas.</Typography>
            <Box sx={{ mt: 2 }}>
              <button onClick={onLogout} style={{ padding: "10px 20px", background: "#fff", color: "#222", border: "none", borderRadius: 6, cursor: "pointer" }}>
                Logout
              </button>
            </Box>
          </TabPanel>
          <TabPanel value={tabValue} index={1}>
            <IdeaSubmission user={user} onBack={() => setTabValue(0)} onIdeaSubmitted={handleIdeaSubmitted} apiBaseUrl={apiBaseUrl} />
          </TabPanel>
          <TabPanel value={tabValue} index={2}>
            <Typography variant="h6" gutterBottom>Submitted Ideas</Typography>
            {loadingIdeas ? (
              <Typography>Loading...</Typography>
            ) : submittedIdeas.length === 0 ? (
              <Typography>No ideas submitted yet.</Typography>
            ) : (
              <ul>
                {submittedIdeas.map(idea => (
                  <li key={idea._id}>
                    <strong>{idea.title}</strong> — Status: <em>{idea.status || "Under Review"}</em>
                  </li>
                ))}
              </ul>
            )}
          </TabPanel>
          <TabPanel value={tabValue} index={3}>
            <Community user={user} apiBaseUrl={apiBaseUrl} />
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

export default Dashboard;
