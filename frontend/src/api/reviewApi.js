import axios from "axios";

const API_URL = "http://localhost:5000/api/reviews";

export const analyzeReview = async ({ text, rating }) => {
  try {
    const res = await axios.post(`${API_URL}/analyze`, { text, rating });
    return res.data;
  } catch (err) {
    console.error("API Error:", err);
    return { error: "Server error" };
  }
};
