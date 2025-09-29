import express from "express";
import { analyzeReview } from "../controller/reviewController.js";
// import { analyzeReview } from "../controller/reviewController";

const router = express.Router();

// POST /api/reviews/analyze
router.post("/analyze", analyzeReview);

export default router;
