app.use("/api/auth", authRoutes);
// ...other routes

// 404 handler (should be last)
app.use((req, res) => {
  res.status(404).send("Sorry can't find that!");
});
