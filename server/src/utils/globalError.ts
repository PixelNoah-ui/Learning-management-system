import type { Request, Response, NextFunction } from "express";
import type AppError from "../utils/AppErro.js";

const sendProdctionError = (err: AppError, res: Response) => {
  if (err.isOperational) {
    res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
    });
  }

  res.status(500).json({
    status: "error",
    message: "Something went wrong",
  });
};

const sendDevelpError = (err: AppError, res: Response) => {
  res.status(err.statusCode).json({
    status: err.status,
    message: err.message,
    error: err,
    stack: err.stack,
  });
};
export const globalError = (
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";

  if (process.env.NODE_ENV === "production") {
    sendProdctionError(err, res);
  }
  if (process.env.NODE_ENV === "development") {
    sendDevelpError(err, res);
  }
};
