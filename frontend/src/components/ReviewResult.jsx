// // // frontend/src/components/ReviewResult.jsx
// // export default function ReviewResult({ result }) {
// //   if (result.error) {
// //     return <div className="mt-6 text-red-600">{result.error}</div>;
// //   }

// //   return (
// //     <div className="mt-6 bg-white p-4 rounded shadow w-96">
// //       <p className="text-lg font-semibold">Verdict: {result.verdict}</p>
// //       <p className="text-gray-600 mb-2">Fake Probability: {(result.fake_probability * 100).toFixed(1)}%</p>

// //       <div className="text-sm">
// //         <strong>Top words pushing towards Fake:</strong>
// //         <ul className="list-disc ml-5 mb-3">
// //           {(result.top_positive && result.top_positive.length > 0) ? result.top_positive.map((t, i) => (
// //             <li key={i}>{t.feature} <span className="text-gray-400">({t.contribution.toFixed(3)})</span></li>
// //           )) : <li className="text-gray-500">none</li>}
// //         </ul>

// //         <strong>Top words pushing towards Genuine:</strong>
// //         <ul className="list-disc ml-5">
// //           {(result.top_negative && result.top_negative.length > 0) ? result.top_negative.map((t, i) => (
// //             <li key={i}>{t.feature} <span className="text-gray-400">({t.contribution.toFixed(3)})</span></li>
// //           )) : <li className="text-gray-500">none</li>}
// //         </ul>
// //       </div>
// //     </div>
// //   );
// // }


// // frontend/src/components/ReviewResult.jsx
// export default function ReviewResult({ result }) {
//   if (!result) return null;

//   if (result.error) {
//     return <div className="mt-6 text-red-600">{result.error}</div>;
//   }

//   // Safe probability calculation
//   const fakeProb = typeof result.probability === "number" ? (result.probability * 100).toFixed(1) : "N/A";

//   return (
//     <div className="mt-6 bg-white p-4 rounded shadow w-96">
//       <p className="text-lg font-semibold">Verdict: {result.prediction || "N/A"}</p>
//       <p className="text-gray-600 mb-4">Fake Probability: {fakeProb}%</p>

//       <div className="text-sm">
//         <strong>Top words pushing towards Fake:</strong>
//         <ul className="list-disc ml-5 mb-3">
//           {result.top_positive && result.top_positive.length > 0 ? (
//             result.top_positive.map((t, i) => (
//               <li key={i}>
//                 {t.feature} <span className="text-gray-400">({t.contribution.toFixed(3)})</span>
//               </li>
//             ))
//           ) : (
//             <li className="text-gray-500">none</li>
//           )}
//         </ul>

//         <strong>Top words pushing towards Genuine:</strong>
//         <ul className="list-disc ml-5">
//           {result.top_negative && result.top_negative.length > 0 ? (
//             result.top_negative.map((t, i) => (
//               <li key={i}>
//                 {t.feature} <span className="text-gray-400">({t.contribution.toFixed(3)})</span>
//               </li>
//             ))
//           ) : (
//             <li className="text-gray-500">none</li>
//           )}
//         </ul>
//       </div>
//     </div>
//   );
// }






import React from "react";

export default function ReviewResult({ result }) {
  if (!result) return null;

  if (result.error) {
    return (
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 border-l-4 shadow-[0_0_20px_rgba(239,68,68,0.3)]">
        <div className="flex items-center space-x-3">
          <span className="text-2xl">⚠️</span>
          <div>
            <h3 className="font-semibold text-red-400">Analysis Error</h3>
            <p className="text-sm text-slate-400 mt-1">{result.error}</p>
          </div>
        </div>
      </div>
    );
  }

  const fakeProb = typeof result.probability === "number" ? (result.probability * 100).toFixed(1) : "N/A";
  // const isFake = result?.verdict?.toLowerCase().includes("fake");
  const isFake = result.prediction == 'Fake';

  console.log(isFake);


  const confidence = Number.parseFloat(fakeProb);

  return (
    <div className="space-y-6">
      {/* Main Result */}
      <div
        className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 border-l-4 ${
          isFake
            ? "border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.3)]"
            : "border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.3)]"
        }`}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center ${
                isFake ? "bg-red-500/20" : "bg-green-500/20"
              }`}
            >
              <span className="text-2xl">{isFake ? "🚨" : "✅"}</span>
            </div>
            <div>
              <h3 className="text-xl font-bold">{result.prediction || "N/A"}</h3>
              <p className="text-sm text-slate-400">{confidence}% confidence</p>
            </div>
          </div>
          <div
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              isFake ? "bg-red-500/20 text-red-400" : "bg-green-500/20 text-green-400"
            }`}
          >
            {isFake ? "Potentially Fake" : "Likely Genuine"}
          </div>
        </div>

        {/* Confidence Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-green-400">Genuine</span>
            <span className="text-red-400">Fake</span>
          </div>
          <div className="w-full bg-slate-700/20 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-1000 ${isFake ? "bg-red-500" : "bg-green-500"}`}
              style={{ width: `${confidence}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Word Analysis */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Fake Indicators */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <div className="flex items-center space-x-2 mb-4">
            <span className="text-red-400">🔴</span>
            <h4 className="font-semibold text-red-400">Fake Indicators</h4>
          </div>
          <div className="space-y-2">
            {result.top_positive && result.top_positive.length > 0 ? (
              result.top_positive.map((item, i) => (
                <div key={i} className="flex items-center justify-between py-2 px-3 bg-red-500/5 rounded-lg">
                  <span className="font-medium text-sm">{item.feature}</span>
                  <span className="text-xs text-slate-400 bg-red-500/10 px-2 py-1 rounded">
                    +{item.contribution.toFixed(3)}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-400 italic">No significant fake indicators found</p>
            )}
          </div>
        </div>

        {/* Genuine Indicators */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <div className="flex items-center space-x-2 mb-4">
            <span className="text-green-400">🟢</span>
            <h4 className="font-semibold text-green-400">Genuine Indicators</h4>
          </div>
          <div className="space-y-2">
            {result.top_negative && result.top_negative.length > 0 ? (
              result.top_negative.map((item, i) => (
                <div key={i} className="flex items-center justify-between py-2 px-3 bg-green-500/5 rounded-lg">
                  <span className="font-medium text-sm">{item.feature}</span>
                  <span className="text-xs text-slate-400 bg-green-500/10 px-2 py-1 rounded">
                    {item.contribution.toFixed(3)}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-400 italic">No significant genuine indicators found</p>
            )}
          </div>
        </div>
      </div>

      {/* Analysis Summary */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
        <h4 className="font-semibold mb-3 flex items-center space-x-2">
          <span>📊</span>
          <span>Analysis Summary</span>
        </h4>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="text-center p-3 bg-slate-700/10 rounded-lg">
            <div className="text-lg font-bold text-blue-400">{fakeProb}%</div>
            <div className="text-slate-400">Fake Probability</div>
          </div>
          <div className="text-center p-3 bg-slate-700/10 rounded-lg">
            <div className="text-lg font-bold text-blue-400">{result.top_positive ? result.top_positive.length : 0}</div>
            <div className="text-slate-400">Risk Factors</div>
          </div>
          <div className="text-center p-3 bg-slate-700/10 rounded-lg">
            <div className="text-lg font-bold text-blue-400">{result.top_negative ? result.top_negative.length : 0}</div>
            <div className="text-slate-400">Trust Signals</div>
          </div>
        </div>
      </div>
    </div>
  );
}





