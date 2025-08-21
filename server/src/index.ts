import express from "express";
import morgan from "morgan";
import helmet from "helmet";
import { globalError } from "./utils/globalError.js";

const app = express();
app.use(express.json());
app.use(helmet());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Welcome to the LMS API",
  });
});

app.all("/{*any}", (req, res, next) => {
  res.status(404).json({
    status: "fail",
    message: `Can't find ${req.originalUrl} on this server`,
  });
});

app.use(globalError);
export default app;
