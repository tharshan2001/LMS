// backend/routes/userRoutes.js
import { Router } from "express";
import {
  getUsers,
  registerUser,
  loginUser,
  logoutUser,
  verifyEmail,
  sendEmailVerification,
  getUserProfile, // <-- import the new profile controller
} from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout",protect, logoutUser);
router.post("/send-verification", sendEmailVerification);
router.get("/verify-email", verifyEmail);

// Protected routes
router.get("/", protect, getUsers);
router.get("/profile", protect, getUserProfile); 

export default router;
