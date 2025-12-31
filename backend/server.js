// backend/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser"; 

import userRoutes from "./routes/userRoutes.js";
import studentGroupRoutes from "./routes/studentGroupRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import courseContentRoutes from "./routes/courseContentRoutes.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5030;

app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:3000",
  credentials: true, // <-- allow cookies to be sent
}));
app.use(express.json());
app.use(cookieParser()); // <-- must come BEFORE your routes

// API Routes
app.use("/api/users", userRoutes);
app.use("/api/student-groups", studentGroupRoutes);
app.use("/api/courses", courseRoutes); // <-- add course routes
app.use("/api/course-contents", courseContentRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
