import express from "express";
import {
  getCourse,
  getCourses,
  getFeatureCourse,
} from "../Controller/courseController.js";
import {
  getEnrolledCourses,
  getMyEnrolledCourse,
} from "../Controller/enrollmentController.js";
const router = express.Router();

router
  .get("/", getCourses)
  .get("/popular", getFeatureCourse)
  .get("/myCourse", getEnrolledCourses)
  .get("/myCourse/:courseId", getMyEnrolledCourse);
router.get("/:courseId", getCourse);

export default router;
