import Instructor from "../Model/instructorModel.js";
import AppError from "../utils/AppErro.js";
import { catchAsync } from "../utils/catchAsyn.js";

export const getTopInstructor = catchAsync(async (req, res, next) => {
  const instructors = await Instructor.find().limit(4);

  if (!instructors.length) {
    return next(new AppError("No instructors available", 404));
  }

  res.status(200).json({
    status: "success",
    data: instructors,
  });
});
