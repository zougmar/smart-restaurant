import express from "express";
import http from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import menuRoutes from "./routes/menuRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import cors from "cors";

dotenv.config();
connectDB();

const app = express();
const server = http.createServer(app);
export const io = new Server(server, { cors: { origin: "http://localhost:3000" } });

app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);

io.on("connection", (socket) => {
  console.log("New client connected:", socket.id);
  socket.on("disconnect", () => console.log("Client disconnected:", socket.id));
  
  // Log when an event is received
  socket.onAny((eventName, ...args) => {
    console.log(`Event received: ${eventName}`, args);
  });
});

const PORT = process.env.PORT || 5002;
server.listen(PORT, "0.0.0.0", () => console.log(`Server running on port ${PORT}`));
