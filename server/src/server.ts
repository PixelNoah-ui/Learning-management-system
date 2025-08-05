import mongoose from "mongoose";
import dotenv from "dotenv";
import app from "./index.js";

dotenv.config();

const dbUrl = process.env.MONGODBdBURL;
const password = process.env.PASSWORD;
if (!dbUrl || !password) {
  throw new Error("something wrong");
}

const DB = dbUrl.replace("<databasePassword", password);
mongoose
  .connect(DB)
  .then(() => console.log("DB connected successfully"))
  .catch(() => console.log("DB connection failed"));

const port = Number(process.env.PORT) | 8001;
app.listen(port, () => console.log(`App is running on port ${port}`));
