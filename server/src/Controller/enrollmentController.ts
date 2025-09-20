import EnrolmentCourse from "../Model/courseEnrolmentModel.js";
import type { Request } from "express";
import Course from "../Model/courseModel.js";
import type { Iuser } from "../Model/userModel.js";
import { catchAsync } from "../utils/catchAsyn.js";
import Stripe from "stripe";
import AppError from "../utils/AppErro.js";
import User from "../Model/userModel.js";
import CourseModule from "../Model/courseModuleModel.js";
// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);

// export const getCheckoutSession = catchAsync(
//   async (req: AuthRequest, res, next) => {
//     const courseId = req.params.courseId;
//     if (!courseId) {
//       return next(new AppError("Course ID is required", 400));
//     }
//     const course = await Course.findById(courseId);
//     if (!course) {
//       return next(new AppError("No course found with that ID", 404));
//     }
//     if (!req.user?.email) {
//       return next(new AppError("User email is required for checkout", 400));
//     }

//     const alreadyEnrolled = await EnrolmentCourse.findOne({
//       user: req.user?._id,
//       course: courseId,
//     });
//     if (alreadyEnrolled) {
//       return next(new AppError("You are already enrolled in this course", 400));
//     }

//     const session = await stripe.checkout.sessions.create({
//       success_url: `${req.protocol}://${req.get(
//         "host"
//       )}/mycourses?courseId=${courseId}`,
//       cancel_url: `${req.protocol}://${req.get("host")}/courses/${course._id}`,
//       customer_email: req.user?.email,
//       client_reference_id: courseId,
//       line_items: [
//         {
//           price_data: {
//             currency: "etb",
//             product_data: {
//               name: course.title,
//               images: [`${course.coverImage}`],
//             },
//             unit_amount: course.price * 100,
//           },
//           quantity: 1,
//         },
//       ],
//     });

//     res.status(200).json({
//       status: "success",
//       session,
//     });
//   }
// );

export const createEnrolledCourse = catchAsync(async (req, res, next) => {
  const userId = req.query.userId as string;
  const user = await User.findById(userId);
  if (!user) {
    return next(new AppError("User not found", 404));
  }
  const { courseId } = req.query;
  await EnrolmentCourse.create({
    course: courseId,
    user: user?._id,
  });

  res.redirect(`${req.protocol}://${req.get("host")}/mycourses`);
});

export const getEnrolledCourses = catchAsync(async (req, res, next) => {
  const userId = req.query.userId;
  const user = await User.findById(userId);
  if (!user) {
    return next(new AppError("User not found", 404));
  }
  const course = await EnrolmentCourse.find({ user: user._id }).populate(
    "course"
  );

  res.status(200).json({
    status: "success",
    data: course,
  });
});
export const getMyEnrolledCourse = catchAsync(async (req, res, next) => {
  const { courseId } = req.params;
  const { userId } = req.query;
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
