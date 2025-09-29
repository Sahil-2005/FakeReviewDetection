// // frontend/src/components/ReviewResult.jsx
// export default function ReviewResult({ result }) {
//   if (result.error) {
//     return <div className="mt-6 text-red-600">{result.error}</div>;
//   }

//   return (
//     <div className="mt-6 bg-white p-4 rounded shadow w-96">
//       <p className="text-lg font-semibold">Verdict: {result.verdict}</p>
//       <p className="text-gray-600 mb-2">Fake Probability: {(result.fake_probability * 100).toFixed(1)}%</p>

//       <div className="text-sm">
//         <strong>Top words pushing towards Fake:</strong>
//         <ul className="list-disc ml-5 mb-3">
//           {(result.top_positive && result.top_positive.length > 0) ? result.top_positive.map((t, i) => (
//             <li key={i}>{t.feature} <span className="text-gray-400">({t.contribution.toFixed(3)})</span></li>
//           )) : <li className="text-gray-500">none</li>}
//         </ul>

//         <strong>Top words pushing towards Genuine:</strong>
//         <ul className="list-disc ml-5">
//           {(result.top_negative && result.top_negative.length > 0) ? result.top_negative.map((t, i) => (
//             <li key={i}>{t.feature} <span className="text-gray-400">({t.contribution.toFixed(3)})</span></li>
//           )) : <li className="text-gray-500">none</li>}
//         </ul>
//       </div>
//     </div>
//   );
// }


// frontend/src/components/ReviewResult.jsx
export default function ReviewResult({ result }) {
  if (!result) return null;

  if (result.error) {
    return <div className="mt-6 text-red-600">{result.error}</div>;
  }

  // Safe probability calculation
  const fakeProb = typeof result.probability === "number" ? (result.probability * 100).toFixed(1) : "N/A";

  return (
    <div className="mt-6 bg-white p-4 rounded shadow w-96">
      <p className="text-lg font-semibold">Verdict: {result.prediction || "N/A"}</p>
      <p className="text-gray-600 mb-4">Fake Probability: {fakeProb}%</p>

      <div className="text-sm">
        <strong>Top words pushing towards Fake:</strong>
        <ul className="list-disc ml-5 mb-3">
          {result.top_positive && result.top_positive.length > 0 ? (
            result.top_positive.map((t, i) => (
              <li key={i}>
                {t.feature} <span className="text-gray-400">({t.contribution.toFixed(3)})</span>
              </li>
            ))
          ) : (
            <li className="text-gray-500">none</li>
          )}
        </ul>

        <strong>Top words pushing towards Genuine:</strong>
        <ul className="list-disc ml-5">
          {result.top_negative && result.top_negative.length > 0 ? (
            result.top_negative.map((t, i) => (
              <li key={i}>
                {t.feature} <span className="text-gray-400">({t.contribution.toFixed(3)})</span>
              </li>
            ))
          ) : (
            <li className="text-gray-500">none</li>
          )}
        </ul>
      </div>
    </div>
  );
}
