const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const resourceRoutes = require("./routes/resourceRoutes");

dotenv.config();
connectDB();

const app = express();

// Parse incoming JSON payloads.
app.use(express.json());

// Enable CORS for frontend app.
app.use(cors());

// Health route to verify server status.
app.get("/api/health", (_req, res) => {
  res
    .status(200)
    .json({ message: "Cloud Learning Resource Portal API is running" });
});

// Authentication routes.
app.use("/api/auth", authRoutes);

// Resource routes.
app.use("/api/resources", resourceRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
