// backend/routes/studentGroupRoutes.js
import express from "express";
import {
  getStudentGroups,
  getStudentGroupById,
  addStudentGroup,
  updateStudentGroup,
  deleteStudentGroup
} from "../controllers/studentGroupController.js";

const router = express.Router();

router.get("/", getStudentGroups);
router.get("/:id", getStudentGroupById);
router.post("/", addStudentGroup);
router.put("/:id", updateStudentGroup);
router.delete("/:id", deleteStudentGroup);

export default router;
