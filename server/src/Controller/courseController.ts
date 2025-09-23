import Course from "../Model/courseModel.js";
import CourseModule from "../Model/courseModuleModel.js";
import { ApiFeature } from "../utils/ApiFeature.js";
import AppError from "../utils/AppErro.js";
import { catchAsync } from "../utils/catchAsyn.js";
import type { Request } from "express";

interface updateCourseBody {
  title?: string;
  description?: string;
  price?: number;
  slug?: string;
  instructor?: {
    name: string;
    profileImage: string;
    bio: string;
    channelUrl: string;
    socialMedia: {
      facebook?: string;
      twitter?: string;
      linkedin?: string;
    };
  };
  coverImage?: string;
  language?: string;
  isPopular?: boolean;
  level?: {
    label: string;
    slug: string;
  };
  category?: {
    label: string;
    slug: string;
  };
  whatYouWillLearn?: string[];
  requirements?: string[];
  videoDetails?: {
    duration: string;
    published: string;
    views: string;
  }[];
}

export const createCourse = catchAsync(async (req, res, next) => {
  const {
    title,
    description,
    price,
    slug,
    instructor,
    coverImage,
    language,
    isPopular,
    level,
    category,
    whatYouWillLearn,
    requirements,
    videoDetails,
  } = req.body;

  const newCourse = await Course.create({
    title,
    description,
    price,
    slug,
    instructor,
    coverImage,
    language,
    isPopular,
    level,
    category,
    whatYouWillLearn,
    requirements,
    videoDetails,
  });
  res.status(201).json({
    status: "success",
    data: newCourse,
  });
});

export const createCourseModule = catchAsync(async (req, res, next) => {
  const { courseId } = req.params;
  if (!courseId) return next(new AppError("Course Id is required", 400));
  const { modules } = req.body;

  const courseModule = await CourseModule.create({
    courseId,
    modules,
  });

  res.status(201).json({
    status: "success",
    data: courseModule,
  });
});

export const updateCourse = catchAsync(async (req, res, next) => {
  const { courseId } = req.params;
  if (!courseId) return next(new AppError("Course Id is required", 400));
  const updateData: updateCourseBody = req.body;

  const updatedCourse = await Course.findByIdAndUpdate(courseId, updateData, {
    new: true,
    runValidators: true,
  });

  if (!updatedCourse)
    return next(new AppError("There is no course with that Id", 404));

  res.status(200).json({
    status: "success",
    data: updatedCourse,
  });
});

export const deleteCourse = catchAsync(async (req, res, next) => {
  const { courseId } = req.params;
  if (!courseId) return next(new AppError("Course Id is required", 400));
  const deleteCourse = await Course.findByIdAndDelete(courseId);
  if (!deleteCourse)
    return next(new AppError("There is no course with that Id", 404));
  await CourseModule.findOneAndDelete({ courseId });
  res.status(204).json({
    status: "success",
    data: null,
  });
});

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

  if (data.length === 0) throw new AppError("There is no Feature course", 404);
  res.status(200).json({
    status: "success",
    data,
  });
});
