import EnrolmentCourse from "../Model/courseEnrolmentModel.js";
import Course from "../Model/courseModel.js";
import type { Iuser } from "../Model/userModel.js";
import { ApiFeature } from "../utils/ApiFeature.js";
import AppError from "../utils/AppErro.js";
import { catchAsync } from "../utils/catchAsyn.js";
import type { Request } from "express";
interface AuthRequest extends Request {
  user?: Iuser;
}

export const getCourses = catchAsync(async (req, res, next) => {
  if (req.query.category && !Array.isArray(req.query.category)) {
    req.query.category = [req.query.category];
  }

  const baseQuery = Course.find();
  const apiFeature = new ApiFeature(baseQuery, req.query)
    .filter()
    .sort()
    .pagination();

  const data = await apiFeature.query;
  const filteredCountQuery = Course.find();
  new ApiFeature(filteredCountQuery, req.query).filter();
  const totalDocs = await filteredCountQuery.countDocuments();

  const limit = 10;
  const totalPage = Math.ceil(totalDocs / limit);

  res.status(200).json({
    status: "success",
    totalPage,
    data,
  });
});
export const getCourse = catchAsync(async (req, res, next) => {
  const { courseId } = req.params;
  const data = await Course.findById(courseId);
  if (!data) {
    next(new AppError("There is no course with that Id", 404));
  }

  const relatedCourse = await Course.find({
    category: data?.category,
    _id: { $ne: data?._id },
  }).limit(4);

  res.status(200).json({
    status: "success",
    data: {
      course: data,
      relatedCourse,
    },
  });
});

export const getFeatureCourse = catchAsync(async (req, res, next) => {
  const data = await Course.find({ isPopular: true }).limit(4);

  if (!data) throw new AppError("There is no Feature course", 404);
  res.status(200).json({
    status: "success",
    data,
  });
});

export const getEnrolledCourse = catchAsync(
  async (req: AuthRequest, res, next) => {
    if (!req.user) {
      return next(new AppError("User doesn't exist", 401));
    }
    const course = await EnrolmentCourse.find({ user: req.user._id });

    res.status(200).json({
      status: "success",
      data: course,
    });
  }
);
