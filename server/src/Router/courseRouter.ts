import express from "express";
import {
  getCourse,
  getCourses,
  getEnrolledCourse,
  getFeatureCourse,
} from "../Controller/courseController.js";
const router = express.Router();

router
  .get("/", getCourses)
  .get("/popular", getFeatureCourse)
  .get("/myCourse", getEnrolledCourse);
router.get("/:courseId", getCourse);

export default router;
