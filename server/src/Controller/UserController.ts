import type { Request } from "express";
import User, { type Iuser } from "../Model/userModel.js";
import { catchAsync } from "../utils/catchAsyn.js";
import AppError from "../utils/AppErro.js";
import Account from "../Model/accountModel.js";
interface AuthRequest extends Request {
  user?: Iuser;
}
export const signUp = catchAsync(async (req: AuthRequest, res, next) => {
  const { name, email, profileImage } = req.body;
  if (!email) {
    return next(new AppError("email is required", 401));
  }
  const user = await User.create({ name, email, profileImage });
  req.user = user;
  res.status(200).json({
    status: "success",
    data: user,
  });
});

export const getUser = catchAsync(async (req, res, next) => {
  const { email } = req.query;
  const user = await User.findOne({ email });
  if (!user) {
    return next(new AppError("User does'nt exist", 404));
  }

  res.status(200).json({
    status: "success",
    data: user,
  });
});

export const createAccountLink = catchAsync(async (req, res, next) => {
  const { userId, provider, providerAccountId } = req.body;
  const data = await Account.create({ userId, provider, providerAccountId });
  res.status(200).json({
    status: "success",
    data,
  });
});

export const getAccountLinked = catchAsync(async (req, res, next) => {
  const { provider, providerAccountId } = req.query;
  const data = await Account.findOne({ provider, providerAccountId });

  if (!data) {
    return next(new AppError("user doesn't exist", 404));
  }

  res.status(200).json({
    status: "success",
    data,
  });
});
