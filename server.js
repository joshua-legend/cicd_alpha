require("dotenv").config();
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Health check endpoint
app.get("/healthz", (req, res) => {
  res.json({ status: "ok" });
});

// Welcome endpoint
app.get("/welcome", (req, res) => {
  res.send("Hello, CI/CD World!");
});

// Echo endpoint
app.post("/echo", (req, res) => {
  res.json(req.body);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
