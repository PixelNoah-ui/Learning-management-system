import AppError from "../utils/AppErro.js";
import { catchAsync } from "../utils/catchAsyn.js";
import jwt from "jsonwebtoken";

export const protectRoutes = catchAsync(async (req, res, next) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  console.log("before Token:", token);
  if (!token) {
    return next(new AppError("please login in to access", 401));
  }
  console.log("token:", token);

  const decode = await jwt.verify(token, process.env.NEXTAUTH_SECRET as string);

  console.log(decode);
  next();
});
