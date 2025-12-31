// backend/middleware/authMiddleware.js
import jwt from "jsonwebtoken";
import pool from "../config/db.js"; // make sure you have access to your DB

const JWT_SECRET = process.env.JWT_SECRET;

export const protect = async (req, res, next) => {
  const token = req.cookies.token || "";

  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // { id, email }
    next();
  } catch (err) {
    // If token expired, clear it from the DB
    if (err.name === "TokenExpiredError") {
      try {
        // Decode without verifying to get user ID
        const decodedExpired = jwt.decode(token);
        if (decodedExpired?.id) {
          await pool.query("UPDATE users SET current_jwt = NULL WHERE id = ?", [
            decodedExpired.id,
          ]);
        }
      } catch (dbErr) {
        console.error("Failed to clear expired token:", dbErr);
      }

      return res
        .status(401)
        .json({ message: "Please log in again." });
    }

    return res.status(401).json({ message: "Invalid token" });
  }
};
