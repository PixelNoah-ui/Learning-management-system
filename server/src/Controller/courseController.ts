import Course from "../Model/courseModel.js";
import { catchAsync } from "../utils/catchAsyn.js";

export const getCourses = catchAsync(async (req, res, next) => {
  const data = await Course.find();
  res.status(200).json({
    status: "success",
    data,
  });
});
