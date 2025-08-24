import express from "express";
import {
  getCourse,
  getCourses,
  getFeatureCourse,
} from "../Controller/courseController.js";
const router = express.Router();

router.get("/", getCourses).get("/popular", getFeatureCourse);
router.get("/:courseId", getCourse);

export default router;
