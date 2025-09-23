import express from "express";
import { getTopInstructor } from "../Controller/instructorController.js";
const router = express.Router();

router.get("/", getTopInstructor);

export default router;
