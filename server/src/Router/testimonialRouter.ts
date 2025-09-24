import express from "express";
import { getTestimonials } from "../Controller/testimonialController.js";

const router = express.Router();
console.log("reached");
router.get("/", getTestimonials);

export default router;
