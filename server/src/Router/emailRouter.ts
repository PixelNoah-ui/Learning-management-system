import express from "express";
import { sendEMailHandler } from "../Controller/emailController.js";

const router = express.Router();

router.post("/", sendEMailHandler);

export default router;
