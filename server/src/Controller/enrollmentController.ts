import EnrolmentCourse from "../Model/courseEnrolmentModel.js";
import type { Request } from "express";
import { catchAsync } from "../utils/catchAsyn.js";
import AppError from "../utils/AppErro.js";
import User from "../Model/userModel.js";
import CourseModule from "../Model/courseModuleModel.js";

export const getEnrolledCourses = catchAsync(async (req, res, next) => {
  const userId = req.query.userId;
  const user = await User.findById(userId);
  if (!user) {
    return next(new AppError("User not found", 404));
  }
  const course = await EnrolmentCourse.find({
    user: user._id,
    status: "paid",
  }).populate("course");

  res.status(200).json({
    status: "success",
    data: course,
  });
});
export const getMyEnrolledCourse = catchAsync(async (req, res, next) => {
  const { courseId } = req.params;
  const { userId } = req.query;
  console.log("getMyEnrolledCourse called with courseId:", courseId);

  const enrolledCourse = await EnrolmentCourse.findOne({
    user: userId,
    course: courseId,
  })
    .populate("course")
    .lean();
  if (!enrolledCourse || !enrolledCourse.course) {
    return next(new AppError("You are not enrolled in this course", 404));
  }
  const courseModules = await CourseModule.findOne({
    courseId: courseId,
  }).lean();

  res.status(200).json({
    status: "success",
    data: {
      ...enrolledCourse.course,
      modules: courseModules?.modules || [],
    },
  });
});
