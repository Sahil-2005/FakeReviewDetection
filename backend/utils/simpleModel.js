export function simpleFakeReviewDetector(text, rating) {
  const suspiciousWords = ["best product ever", "guaranteed", "sponsored", "buy now", "100%"];
  let score = 0;

  suspiciousWords.forEach(word => {
    if (text.toLowerCase().includes(word)) {
      score += 0.2;
    }
  });

  if (rating === 5 && text.length < 10) {
    score += 0.3; // suspicious short + 5-star
  }

  const probability = Math.min(score, 1.0);

  return {
    fakeProbability: probability,
    verdict: probability > 0.5 ? "Likely Fake" : "Likely Genuine",
    explanation: `Suspicious score: ${probability.toFixed(2)}`
  };
}
