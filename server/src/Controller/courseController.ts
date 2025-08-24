import Course from "../Model/courseModel.js";
import AppError from "../utils/AppErro.js";
import { catchAsync } from "../utils/catchAsyn.js";

export const getCourses = catchAsync(async (req, res, next) => {
  const data = await Course.find();
  res.status(200).json({
    status: "success",
    data,
  });
});
export const getCourse = catchAsync(async (req, res, next) => {
  const { courseId } = req.params;
  const data = await Course.findById(courseId);
  if (!data) {
    next(new AppError("There is no course with that Id", 404));
  }

  res.status(200).json({
    status: "success",
    data,
  });
});
