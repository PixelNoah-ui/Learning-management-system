import type { Request, Response, NextFunction } from "express";
import User from "../Model/userModel.js";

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
    next(error); // Pass error to error-handling middleware
  }
};
