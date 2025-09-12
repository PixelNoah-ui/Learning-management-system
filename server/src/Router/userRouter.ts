import express from "express";
import {
  createAccountLink,
  getAccountLinked,
  getUser,
  signUp,
} from "../Controller/UserController.js";
const router = express.Router();

router
  .get("/", getUser)
  .get("/account", getAccountLinked)
  .post("/account", createAccountLink)
  .post("/signup", signUp);

export default router;
