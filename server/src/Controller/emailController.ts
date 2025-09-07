import { catchAsync } from "../utils/catchAsyn.js";
import { sendEmail } from "../utils/email.js";

export const sendEMailHandler = catchAsync(async (req, res, next) => {
  const { email, name, phone, message, department, years } = req.body;

  await sendEmail({ email, name, phone, message, department, years });

  res.status(200).json({
    status: "success",
    message: "Email send successfully",
  });
});
