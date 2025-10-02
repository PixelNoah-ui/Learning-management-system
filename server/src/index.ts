import express from "express";
import morgan from "morgan";
import helmet from "helmet";
import cors from "cors";
import { globalError } from "./utils/globalError.js";
import courseRouter from "./Router/courseRouter.js";
import emailRouter from "./Router/emailRouter.js";
import userRouter from "./Router/userRouter.js";
import instructorRouter from "./Router/instructorRouter.js";
import testimonialRouter from "./Router/testimonialRouter.js";
import PaymentRouter from "./Router/PaymentRouter.js";

const app = express();
app.use(express.json());
app.use(helmet());
app.use(morgan("dev"));
app.use(
  cors({
    origin: [
      "https://learning-management-system-eight-kappa.vercel.app", // your frontend
      "https://learning-management-system-taro.onrender.com", // your backend (if you need testing from here)
    ],
    credentials: true, // if you use cookies/auth
  })
);

app.use("/api/v1/courses", courseRouter);
app.use("/api/v1/contact", emailRouter);
app.use("/api/v1/user", userRouter);
app.use("/api/v1/payments", PaymentRouter);
app.use("/api/v1/instructors", instructorRouter);
app.use("/api/v1/testimonials", testimonialRouter);

app.all("/{*any}", (req, res, next) => {
  res.status(404).json({
    status: "fail",
    message: `Can't find ${req.originalUrl} on this server`,
  });
});

app.use(globalError);
export default app;
