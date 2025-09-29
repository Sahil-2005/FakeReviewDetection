// import { useState } from "react";
// import ReviewForm from "./components/ReviewForm";
// import ReviewResult from "./components/ReviewResult";

// function App() {
//   const [result, setResult] = useState(null);

//   return (
//     <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-8">
//       <h1 className="text-2xl font-bold mb-6">🕵️ Fake Review Detector</h1>
//       <ReviewForm onResult={setResult} />
//       {result && <ReviewResult result={result} />}
//     </div>
//   );
// }

// export default App;


import { useState } from "react";
import ReviewForm from "./components/ReviewForm";
import ReviewResult from "./components/ReviewResult";

export default function App() {
  const [result, setResult] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-100 relative">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[length:50px_50px]"></div>

      {/* Header */}
      <header className="relative border-b border-slate-700/50 bg-slate-900/50 backdrop-blur-sm">
        <div className="px-6 py-4 max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">🔍</span>
              </div>
              <h1 className="text-xl font-semibold">ReviewGuard</h1>
            </div>
            <div className="flex items-center space-x-4 text-sm text-slate-400">
              <span>AI-Powered Detection</span>
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative px-6 py-12 max-w-7xl mx-auto">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                Detect Fake Reviews
              </span>
              <br />
              <span className="text-slate-100">with AI Precision</span>
            </h1>
            <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
              Advanced machine learning algorithms analyze review patterns, language, and sentiment to identify
              potentially fraudulent content with industry-leading accuracy.
            </p>

            {/* Trust indicators */}
            <div className="flex items-center justify-center space-x-8 text-sm text-slate-400 mb-12">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full bg-green-500"></div>
                <span>98% Accuracy</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                <span>Real-time Analysis</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
                <span>Enterprise Grade</span>
              </div>
            </div>
          </div>

          {/* Main Interface */}
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Input Section */}
            <div className="space-y-6">
              <ReviewForm onResult={setResult} />

              {/* Features */}
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                <h3 className="font-semibold mb-4 text-slate-100">Detection Features</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    <span className="text-slate-400">Language pattern analysis</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    <span className="text-slate-400">Sentiment authenticity scoring</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    <span className="text-slate-400">Word contribution analysis</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    <span className="text-slate-400">Rating consistency check</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Results Section */}
            <div className="space-y-6">
              {result ? (
                <ReviewResult result={result} />
              ) : (
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-slate-700/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🤖</span>
                  </div>
                  <h3 className="font-semibold mb-2">Ready to Analyze</h3>
                  <p className="text-slate-400 text-sm">
                    Paste a review and select a rating to get started with AI-powered fake review detection.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative border-t border-slate-700/50 mt-20">
        <div className="px-6 py-8 max-w-7xl mx-auto text-center text-sm text-slate-400">
          <p>Powered by advanced machine learning • Built for accuracy and trust</p>
        </div>
      </footer>
    </div>
  );
}
