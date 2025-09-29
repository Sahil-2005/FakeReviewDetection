# ml/serve_model.py
from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import os
import numpy as np
from typing import List

MODEL_DIR = "ml/artifacts"
VECT_PATH = os.path.join(MODEL_DIR, "vectorizer.joblib")
MODEL_PATH = os.path.join(MODEL_DIR, "model.joblib")
FEATURES_PATH = os.path.join(MODEL_DIR, "feature_coefs.json")

# Load artifacts
print("Loading vectorizer and model...")
vectorizer = joblib.load(VECT_PATH)
model = joblib.load(MODEL_PATH)

# Load feature coefs mapping
import json
with open(FEATURES_PATH, "r", encoding="utf-8") as f:
    feat_info = json.load(f)  # list of dicts {"feature":..., "coef":...}

# Build fast lookup: index -> feature, coef
feature_list = [item["feature"] for item in feat_info]
coef_array = np.array([item["coef"] for item in feat_info])

app = FastAPI(title="Fake Review Model API")

class PredictRequest(BaseModel):
    text: str
    rating: int = None  # optional, may be used by Node to send metadata

class FeatureContribution(BaseModel):
    feature: str
    contribution: float

class PredictResponse(BaseModel):
    fake_probability: float
    verdict: str
    top_positive: List[FeatureContribution]  # features pushing towards fake
    top_negative: List[FeatureContribution]  # features pushing towards genuine

@app.post("/predict", response_model=PredictResponse)
def predict(req: PredictRequest):
    text = req.text or ""
    tf = vectorizer.transform([text])  # sparse vector shape (1, n_features)
    proba = float(model.predict_proba(tf)[0,1])  # probability of label=1 (fake)

    # Explanation: contribution = coef * tfidf_value
    tf_dense = tf.toarray()[0]  # shape (n_features,)
    contributions = coef_array * tf_dense  # positive => contributes to fake, negative => to genuine

    # Get top features by absolute contribution and separate positive & negative
    top_n = 8
    # positive contributors
    pos_idx = np.argsort(-contributions)[:top_n]
    neg_idx = np.argsort(contributions)[:top_n]

    top_positive = [{"feature": feature_list[i], "contribution": float(contributions[i])} for i in pos_idx if contributions[i] > 0]
    top_negative = [{"feature": feature_list[i], "contribution": float(contributions[i])} for i in neg_idx if contributions[i] < 0]

    verdict = "Likely Fake" if proba >= 0.5 else "Likely Genuine"

    return {
        "fake_probability": proba,
        "verdict": verdict,
        "top_positive": top_positive,
        "top_negative": top_negative
    }
