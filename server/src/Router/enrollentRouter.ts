import express from "express";
import { getCheckoutSession } from "../Controller/enrollmentController.js";
const router = express.Router();
router.get("/create-checkout-session/:courseId", getCheckoutSession);
export default router;
