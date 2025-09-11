import type { Request, Response, NextFunction } from "express";
import User from "../Model/userModel.js";
import { catchAsync } from "../utils/catchAsyn.js";
import AppError from "../utils/AppErro.js";

export const SignUp = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, name, avatar } = req.body;

    if (!email || !name) {
      return res
        .status(400)
        .json({ success: false, message: "Email and name are required." });
    }

    const user = await User.create({ name, email, avatar });

    res.status(201).json({
      success: true,
      data: { user },
    });
  } catch (error) {
    next(error);
  }
};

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
