import mongoose from "mongoose";
import dotenv from "dotenv";
import app from "./index.js";

dotenv.config();

process.on("uncaughtException", (err) => {
  console.log("uncaughtException", err);
  process.exit(1);
});

const dbUrl = process.env.MONGODBdBURL;
const password = process.env.PASSWORD;
if (!dbUrl || !password) {
  throw new Error("something wrong");
}

const DB = dbUrl.replace("<db_password>", password);
mongoose
  .connect(DB)
  .then(() => {
    console.log("DB connected successfully");
  })
  .catch((err) => console.log("DB connection Error ", err));

const port = Number(process.env.PORT) | 8001;
const server = app.listen(port, () =>
  console.log(`App is running on port ${port}`)
);

process.on("unhandledRejection", (err) => {
  console.log("unhandledRejection", err);
  server.close(() => process.exit(1));
});
