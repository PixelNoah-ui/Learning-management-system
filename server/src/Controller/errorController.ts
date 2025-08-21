import type { NextFunction, Request, Response } from "express";
interface AppError extends Error {
  statusCode?: number;
  status?: string;
}

export const globalError = (
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "fail";

  res.status(err.statusCode).json({
    status: err.status,
    message: err.message,
  });
};
