// backend/server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import taskRoutes from "./routes/tasks.js";

dotenv.config();
const app = express();

app.use(cors()); // in dev allow all OR app.use(cors({ origin: "http://localhost:5173" }))
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

const MONGO = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/todo-app";
mongoose
  .connect(MONGO)
  .then(() => {
    console.log("MongoDB connected");
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log("Server running on", PORT));
  })
  .catch((err) => console.error("Mongo connect error:", err));
