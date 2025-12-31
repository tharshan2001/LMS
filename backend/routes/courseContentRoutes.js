import express from "express";
import {
  addCourseContent,
  updateCourseContent,
  deleteCourseContent,
  getCourseContents
} from "../controllers/courseContentController.js";

const router = express.Router();

// Get all contents for a course
router.get("/:courseId", getCourseContents);

// Add new course content
router.post("/", addCourseContent); 
// Update course content
router.put("/:id", updateCourseContent);

// Delete course content
router.delete("/:id", deleteCourseContent);

export default router;
