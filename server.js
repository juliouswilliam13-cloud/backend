const express = require("express");
const cors = require("cors");
// require("dotenv").config();

const app = express();

// // Middleware
app.use(cors()); // allow all frontend
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// // API route
// app.get("/api/data", (req, res) => {
//   res.json({ message: "Hello from backend 👋" });
// });

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


