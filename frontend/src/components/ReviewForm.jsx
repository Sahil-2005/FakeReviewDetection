import { useState } from "react";
import { analyzeReview } from "../api/reviewApi";

export default function ReviewForm({ onResult }) {
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await analyzeReview({ text, rating });
    onResult(result);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 shadow-md rounded-md w-96">
      <textarea
        className="border w-full p-2 mb-4 rounded"
        rows="4"
        placeholder="Paste review text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <label className="block mb-2">
        Rating:
        <select
          className="ml-2 border rounded p-1"
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
        >
          {[1,2,3,4,5].map(r => <option key={r} value={r}>{r}</option>)}
        </select>
      </label>
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Analyze Review
      </button>
    </form>
  );
}
