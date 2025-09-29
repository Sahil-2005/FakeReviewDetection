// import { useState } from "react";
// import { analyzeReview } from "../api/reviewApi";

// export default function ReviewForm({ onResult }) {
//   const [text, setText] = useState("");
//   const [rating, setRating] = useState(5);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const result = await analyzeReview({ text, rating });
//     onResult(result);
//   };

//   return (
//     <form onSubmit={handleSubmit} className="bg-white p-6 shadow-md rounded-md w-96">
//       <textarea
//         className="border w-full p-2 mb-4 rounded"
//         rows="4"
//         placeholder="Paste review text here..."
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//       />
//       <label className="block mb-2">
//         Rating:
//         <select
//           className="ml-2 border rounded p-1"
//           value={rating}
//           onChange={(e) => setRating(Number(e.target.value))}
//         >
//           {[1,2,3,4,5].map(r => <option key={r} value={r}>{r}</option>)}
//         </select>
//       </label>
//       <button
//         type="submit"
//         className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
//       >
//         Analyze Review
//       </button>
//     </form>
//   );
// }





// import React, { useState } from "react";

// // Button component
// const Button = React.forwardRef(({ className = "", variant = "default", size = "default", ...props }, ref) => {
//   const baseClasses =
//     "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

//   const variantClasses = {
//     default: "bg-blue-600 text-white hover:bg-blue-700",
//     destructive: "bg-red-600 text-white hover:bg-red-700",
//     outline: "border border-slate-600 bg-transparent hover:bg-slate-800 hover:text-white",
//     secondary: "bg-slate-700 text-white hover:bg-slate-600",
//     ghost: "hover:bg-slate-800 hover:text-white",
//     link: "text-blue-400 underline-offset-4 hover:underline",
//   };

//   const sizeClasses = {
//     default: "h-10 px-4 py-2",
//     sm: "h-9 rounded-md px-3",
//     lg: "h-11 rounded-md px-8",
//     icon: "h-10 w-10",
//   };

//   const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

//   return <button className={classes} ref={ref} {...props} />;
// });
// Button.displayName = "Button";

// // Mock API function - replace with your actual API
// const analyzeReview = async ({ text, rating }) => {
//   await new Promise((resolve) => setTimeout(resolve, 1500)); // simulate delay
//   const fakeProb = Math.random();
//   return {
//     prediction: fakeProb > 0.5 ? "FAKE" : "GENUINE",
//     probability: fakeProb,
//     top_positive: [
//       { feature: "amazing", contribution: 0.234 },
//       { feature: "perfect", contribution: 0.189 },
//       { feature: "incredible", contribution: 0.156 },
//     ],
//     top_negative: [
//       { feature: "quality", contribution: -0.145 },
//       { feature: "delivery", contribution: -0.123 },
//       { feature: "service", contribution: -0.098 },
//     ],
//   };
// };

// // Main ReviewForm component
// export default function ReviewForm({ onResult }) {
//   const [text, setText] = useState("");
//   const [rating, setRating] = useState(5);
//   const [isAnalyzing, setIsAnalyzing] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!text.trim()) return;

//     setIsAnalyzing(true);
//     try {
//       const result = await analyzeReview({ text, rating });
//       onResult(result);
//     } catch (error) {
//       onResult({ error: "Analysis failed. Please try again." });
//     } finally {
//       setIsAnalyzing(false);
//     }
//   };

//   return (
//     <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
//       <div className="flex items-center space-x-3 mb-6">
//         <div className="w-8 h-8 rounded-lg bg-blue-600/20 flex items-center justify-center">
//           <span className="text-blue-400 text-sm">📝</span>
//         </div>
//         <h2 className="text-lg font-semibold">Review Analysis</h2>
//       </div>

//       <form onSubmit={handleSubmit} className="space-y-6">
//         {/* Text Input */}
//         <div className="space-y-2">
//           <label className="text-sm font-medium text-slate-100">Review Text</label>
//           <textarea
//             className="w-full h-32 px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-colors resize-none"
//             placeholder="Paste the review text you want to analyze for authenticity..."
//             value={text}
//             onChange={(e) => setText(e.target.value)}
//             disabled={isAnalyzing}
//           />
//           <div className="flex justify-between text-xs text-slate-400">
//             <span>Minimum 10 characters recommended</span>
//             <span>{text.length} characters</span>
//           </div>
//         </div>

//         {/* Rating Input */}
//         <div className="space-y-2">
//           <label className="text-sm font-medium text-slate-100">Review Rating</label>
//           <div className="flex items-center space-x-4">
//             <select
//               className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-colors"
//               value={rating}
//               onChange={(e) => setRating(Number(e.target.value))}
//               disabled={isAnalyzing}
//             >
//               {[1, 2, 3, 4, 5].map((r) => (
//                 <option key={r} value={r}>
//                   {r} Star{r !== 1 ? "s" : ""}
//                 </option>
//               ))}
//             </select>
//             <div className="flex space-x-1">
//               {[1, 2, 3, 4, 5].map((star) => (
//                 <span key={star} className={`text-lg ${star <= rating ? "text-yellow-400" : "text-slate-600"}`}>
//                   ⭐
//                 </span>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Submit Button */}
//         <Button
//           type="submit"
//           disabled={!text.trim() || isAnalyzing}
//           className="w-full h-12 font-medium rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
//         >
//           {isAnalyzing ? (
//             <div className="flex items-center space-x-2">
//               <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
//               <span>Analyzing Review...</span>
//             </div>
//           ) : (
//             <div className="flex items-center space-x-2">
//               <span>🔍</span>
//               <span>Analyze Review</span>
//             </div>
//           )}
//         </Button>
//       </form>
//     </div>
//   );
// }


import React, { useState } from "react";
import axios from "axios";

// Button component
const Button = React.forwardRef(({ className = "", variant = "default", size = "default", ...props }, ref) => {
  const baseClasses =
    "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

  const variantClasses = {
    default: "bg-blue-600 text-white hover:bg-blue-700",
    destructive: "bg-red-600 text-white hover:bg-red-700",
    outline: "border border-slate-600 bg-transparent hover:bg-slate-800 hover:text-white",
    secondary: "bg-slate-700 text-white hover:bg-slate-600",
    ghost: "hover:bg-slate-800 hover:text-white",
    link: "text-blue-400 underline-offset-4 hover:underline",
  };

  const sizeClasses = {
    default: "h-10 px-4 py-2",
    sm: "h-9 rounded-md px-3",
    lg: "h-11 rounded-md px-8",
    icon: "h-10 w-10",
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
  return <button className={classes} ref={ref} {...props} />;
});
Button.displayName = "Button";

// API call function
const API_URL = "http://localhost:5000/api/reviews";

const analyzeReview = async ({ text, rating }) => {
  try {
    const res = await axios.post(`${API_URL}/analyze`, { text, rating });
    return res.data;
  } catch (err) {
    console.error("API Error:", err);
    return { error: "Server error" };
  }
};

// Main ReviewForm component
export default function ReviewForm({ onResult }) {
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    setIsAnalyzing(true);
    try {
      const res = await analyzeReview({ text, rating });
      setResult(res);
      onResult(res);
    } catch (error) {
      const errRes = { error: "Analysis failed. Please try again." };
      setResult(errRes);
      onResult(errRes);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // const isFake = result?.prediction === "FAKE";

  const isFake = result?.verdict?.toLowerCase().includes("fake");

   
  return (
    <div className="space-y-6">
      {/* Form */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-8 h-8 rounded-lg bg-blue-600/20 flex items-center justify-center">
            <span className="text-blue-400 text-sm">📝</span>
          </div>
          <h2 className="text-lg font-semibold">Review Analysis</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Text Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-100">Review Text</label>
            <textarea
              className="w-full h-32 px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-colors resize-none"
              placeholder="Paste the review text you want to analyze for authenticity..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              disabled={isAnalyzing}
            />
            <div className="flex justify-between text-xs text-slate-400">
              <span>Minimum 10 characters recommended</span>
              <span>{text.length} characters</span>
            </div>
          </div>

          {/* Rating Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-100">Review Rating</label>
            <div className="flex items-center space-x-4">
              <select
                className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-colors"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                disabled={isAnalyzing}
              >
                {[1, 2, 3, 4, 5].map((r) => (
                  <option key={r} value={r}>
                    {r} Star{r !== 1 ? "s" : ""}
                  </option>
                ))}
              </select>
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className={`text-lg ${star <= rating ? "text-yellow-400" : "text-slate-600"}`}>
                    ⭐
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={!text.trim() || isAnalyzing}
            className="w-full h-12 font-medium rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isAnalyzing ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Analyzing Review...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <span>🔍</span>
                <span>Analyze Review</span>
              </div>
            )}
          </Button>
        </form>
      </div>

      {/* Result Preview */}
      {result && (
        <div
          className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 border-l-4 ${
            result.error ? "border-red-500" : isFake ? "border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.3)]" : "border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.3)]"
          }`}
        >
          {result.error ? (
            <p className="text-red-400">{result.error}</p>
          ) : (
            <div>
              <h3 className="text-lg font-bold mb-2">{result.prediction}</h3>
              <p className="text-sm text-slate-400">
                Fake Probability: {result.probability ? (result.probability * 100).toFixed(1) : "N/A"}%
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
