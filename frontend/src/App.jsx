import { useState } from "react";
import ReviewForm from "./components/ReviewForm";
import ReviewResult from "./components/ReviewResult";

function App() {
  const [result, setResult] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-8">
      <h1 className="text-2xl font-bold mb-6">🕵️ Fake Review Detector</h1>
      <ReviewForm onResult={setResult} />
      {result && <ReviewResult result={result} />}
    </div>
  );
}

export default App;
