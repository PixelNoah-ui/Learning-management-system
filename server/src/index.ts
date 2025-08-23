import express from "express";
import morgan from "morgan";
import helmet from "helmet";
import { globalError } from "./utils/globalError.js";
import courseRouter from "./Router/courseRouter.js";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(helmet());
app.use(morgan("dev"));
app.use(
  cors({
    origin: " http://10.153.71.214:3000", // your frontend URL
    credentials: true, // allow cookies/auth headers
  })
);

app.use("/api/v1/courses", courseRouter);

app.all("/{*any}", (req, res, next) => {
  res.status(404).json({
    status: "fail",
    message: `Can't find ${req.originalUrl} on this server`,
  });
});

app.use(globalError);
export default app;
