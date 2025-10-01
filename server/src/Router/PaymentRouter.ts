import express from "express";
import {
  chapaCallBack,
  createchapaPayment,
} from "../Controller/paymentController.js";
const router = express.Router();

router.post("/initialize/:courseId", createchapaPayment);
router.get("/callback", chapaCallBack);
export default router;
