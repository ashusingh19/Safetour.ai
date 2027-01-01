require("dotenv").config();

const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const tripRoutes = require("./routes/tripRoutes");
const safetyRoutes = require("./routes/safetyRoutes");
const hotelRoutes = require("./routes/hotelRoutes");
const weatherRoutes = require("./routes/weatherRoutes");

const app = express();
const server = http.createServer(app);

// Socket.IO
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_ORIGIN || "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
  },
});

app.set("io", io);
// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "*",
  })
);

app.use(express.json());
// Health Check
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "SafeOpsX API",
    database: "connected",
  });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/trips", tripRoutes);
app.use("/api/safety", safetyRoutes);
app.use("/api/hotels", hotelRoutes);
app.use("/api/weather", weatherRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
    path: req.originalUrl,
  });
});

// Socket.IO Events
io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);

  socket.on("location:update", (data) => {
    console.log("Location update received:", data);

    socket.broadcast.emit("location:updated", data);
  });

  socket.on("disconnect", () => {
    console.log("Socket disconnected:", socket.id);
  });
});

// Start Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Connect MongoDB first
    await connectDB();

    // Start server only after DB connection succeeds
    server.listen(PORT, () => {
      console.log("SafeOpsX API running on port", PORT);
      console.log(`Health: http://localhost:${PORT}/health`);
    });
  } catch (error) {
    console.error("Failed to start SafeOpsX server");
    console.error(error.message);

    process.exit(1);
  }
};

startServer();