import Testimonial from "../Model/TestimonialModule.js";
import AppError from "../utils/AppErro.js";
import { catchAsync } from "../utils/catchAsyn.js";

export const getTestimonials = catchAsync(async (req, res, next) => {
  const data = await Testimonial.find().limit(3);
  if (!data.length) {
    return next(new AppError("Testimonial is not available", 404));
  }

  res.status(200).json({
    status: "success",
    data,
  });
});
