import EnrolmentCourse from "../Model/courseEnrolmentModel.js";
import Course from "../Model/courseModel.js";
import User from "../Model/userModel.js";
import AppError from "../utils/AppErro.js";
import { catchAsync } from "../utils/catchAsyn.js";
import axios from "axios";
interface payloadType {
  amount: string;
  email: string;
  currency: string;
  first_name: string;
  last_name: string;
  tx_ref: string;
  callback_url: string;
  return_url: string;
  customization: Record<string, string>;
}
export const createchapaPayment = catchAsync(async (req, res, next) => {
  const { email } = req.query;
  const { courseId } = req.params;
  const user = await User.findOne({ email });
  if (!user) {
    return next(new AppError("Please login to access this service", 401));
  }

  const course = await Course.findById(courseId);
  if (!course) {
    return next(
      new AppError("Course is no longer exist.please try agin later", 401)
    );
  }

  const alreadyEnrolledCourse = await EnrolmentCourse.findOne({
    user: user.id,
    course: course.id,
  });
 
  if (alreadyEnrolledCourse) {
    return next(new AppError("You alreadyEnrolled this course", 401));
  }

  const tx_ref = `lms_${Date.now()}_${user.id}`;
  await EnrolmentCourse.create({
    user: user.id,
    course: course.id,
    tx_ref,
    price: course.price,
  });
  const payload: payloadType = {
    amount: String(course.price),
    currency: "ETB",
    email: user.email,
    first_name: user?.first_name || "",
    last_name: user?.last_name || "",
    tx_ref,
    callback_url: `${process.env.BACKEND_BASE_URL}/api/v1/payments/callback`,
    return_url: `${process.env.NEXT_PUBLIC_API_URL}/mycourse`,
    customization: { title: "Purchase course" },
  };
  try {
    const chapaRes = await axios.post(
      "https://api.chapa.co/v1/transaction/initialize",
      payload,
      {
        headers: {
          Authorization: `Bearer ${process.env.CHAPA_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );
    if (!chapaRes.data) {
      console.log(chapaRes);
    }
    res.status(200).json({
      status: chapaRes.data.status,
      data: chapaRes.data.data,
    });
  } catch (error) {
    console.log(error);
  }
});
export const chapaCallBack = catchAsync(async (req, res, next) => {
  const { trx_ref } = req.query;
  const verifyResp = await axios.get(
    `https://api.chapa.co/v1/transaction/verify/${trx_ref}`,
    { headers: { Authorization: `Bearer ${process.env.CHAPA_SECRET_KEY}` } }
  );

  if (verifyResp.data.status === "success") {
    await EnrolmentCourse.findOneAndUpdate(
      { tx_ref: trx_ref },
      { status: "paid" },
      { new: true }
    );
  }
});
