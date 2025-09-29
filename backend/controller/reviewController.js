// backend/controllers/reviewController.js
import axios from "axios";

const MODEL_API_URL = process.env.MODEL_API_URL || "http://localhost:8000/predict";

export const analyzeReview = async (req, res) => {
  const { text, rating } = req.body;

  if (!text) {
    return res.status(400).json({ error: "Review text is required" });
  }

  try {
    // Call Python model server
    const resp = await axios.post(MODEL_API_URL, { text, rating });
    const data = resp.data;

    // data: { fake_probability, verdict, top_positive, top_negative }
    return res.json(data);
  } catch (err) {
    console.error("Error calling model server:", err.message || err);
    // Fallback: basic keyword detector if model server fails
    try {
      const { simpleFakeReviewDetector } = await import("../utils/simpleModel.js");
      const fallback = simpleFakeReviewDetector(text, rating);
      return res.json({ ...fallback, note: "fallback (model server unavailable)" });
    } catch (e) {
      return res.status(500).json({ error: "Model server error and fallback failed" });
    }
  }
};
