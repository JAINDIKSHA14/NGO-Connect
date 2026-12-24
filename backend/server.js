const express = require("express");
const cors = require("cors");
require("dotenv").config();
const cookieparser=require("cookie-parser");
const connectDB = require("./src/config/db");
const authRoutes = require("./src/routes/authRoutes");
const profileRoutes = require("./src/routes/profileRoutes");
const ngoRoutes = require("./src/routes/ngoRoutes");
const collaborationRoutes = require("./src/routes/collaborationRoutes");

const app = express();

// Middlewares
app.use(cors({
     origin: [
        "http://localhost:5173",
        "http://localhost:5174"
    ],
    credentials: true
}));


app.use(express.json());
app.use(cookieparser());
// Routes
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/ngos", ngoRoutes);
app.use("/api/collaborations", collaborationRoutes);


// Test API
app.get("/", (req, res) => {
  res.send("NGO Connect Backend is Running!");
});

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
