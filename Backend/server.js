import express from "express";
import userRoutes from './routes/userRoute.js';
import noteRoutes from "./routes/notesRoute.js";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from './config/db.js';
import { setIO } from "./controllers/noteController.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

connectDB();

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

// inject io into controller
setIO(io);

io.on("connection", (socket) => {
  console.log("Client connected");
  socket.on("disconnect", () => console.log("Client disconnected"));
});

// ROUTES
app.use('/api/v1/auth', userRoutes);
app.use("/api/v1/notes", noteRoutes);  // FIXED

const PORT = process.env.PORT || 3000;
server.listen(PORT, () =>
  console.log(`Server is running on PORT :: ${PORT}`)
);
