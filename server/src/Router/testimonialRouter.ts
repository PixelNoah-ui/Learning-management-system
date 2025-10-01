import express from "express";
import { getTestimonials } from "../Controller/testimonialController.js";

const router = express.Router();
router.get("/", getTestimonials);

export default router;
