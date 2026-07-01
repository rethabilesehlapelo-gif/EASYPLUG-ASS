const express = require("express");
const cors = require("cors");
const todoRoutes = require("./routes/todos");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // allow the React frontend (different port) to call this API
app.use(express.json()); // parse JSON request bodies

// Health check / welcome route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the Petal Tasks API \u{1F338}\u2728" });
});

// Todo routes
app.use("/api/todos", todoRoutes);

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Generic error handler (safety net)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Something went wrong on the server" });
});

app.listen(PORT, () => {
  console.log(`\u{1F338} Petal Tasks API running at http://localhost:${PORT}`);
});
