import express from "express";
import morgan from "morgan";
import helmet from "helmet";
import userRouter from "./Router/UserRouter.js";

const app = express();
app.use(express.json());
app.use(helmet());
app.use(morgan("dev"));

app.use("/api/v1/user", userRouter);

export default app;

// IIlVsiI1Ry7nqOyr
