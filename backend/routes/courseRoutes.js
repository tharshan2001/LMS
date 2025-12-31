import express from "express";
import {
  getCourses,
  getCourseById,
  addCourse,
  updateCourse,
  deleteCourse,
  getCoursesByGroupCode
} from "../controllers/courseController.js";

const router = express.Router();

// Route to get all courses
router.get("/", getCourses);

router.get("/group/code/:group_code", getCoursesByGroupCode);

// Route to get a single course by ID
router.get("/:id", getCourseById);

// CRUD routes
router.post("/", addCourse);
router.put("/:id", updateCourse);
router.delete("/:id", deleteCourse);

export default router;
