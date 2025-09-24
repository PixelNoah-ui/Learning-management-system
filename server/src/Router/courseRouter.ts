import express from "express";
import {
  createCourse,
  createCourseModule,
  deleteCourse,
  getCourse,
  getCourses,
  getFeatureCourse,
  updateCourse,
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
router
  .post("/create", createCourse)
  .post("/:courseId/modules", createCourseModule);
router.put("/courseId/updateCourse", updateCourse);
router.delete("/courseId/deleteCourse", deleteCourse);

export default router;
