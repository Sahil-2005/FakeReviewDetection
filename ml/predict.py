from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import numpy as np
import json

app = FastAPI()

# Load model artifacts
MODEL_PATH = "./artifacts/model.joblib"
VECT_PATH = "./artifacts/vectorizer.joblib"
FEATURES_PATH = "./artifacts/feature_coefs.json"

model = joblib.load(MODEL_PATH)
vectorizer = joblib.load(VECT_PATH)
with open(FEATURES_PATH, "r", encoding="utf-8") as f:
    feat_info = json.load(f)

# Feature lists for explanation
feature_list = [item["feature"] for item in feat_info]
coef_array = np.array([item["coef"] for item in feat_info])

class PredictRequest(BaseModel):
    text: str

@app.post("/predict")
def predict(req: PredictRequest):
    text = req.text
    X = vectorizer.transform([text])
    pred_prob = float(model.predict_proba(X)[0,1])
    pred_label = "Fake" if pred_prob >= 0.5 else "Real"

    # Feature contribution
    contributions = coef_array * X.toarray()[0]
    top_n = 5
    top_positive = [{"feature": feature_list[i], "contribution": float(contributions[i])}
                    for i in np.argsort(-contributions)[:top_n] if contributions[i] > 0]
    top_negative = [{"feature": feature_list[i], "contribution": float(contributions[i])}
                    for i in np.argsort(contributions)[:top_n] if contributions[i] < 0]

    return {
        "prediction": pred_label,
        "probability": pred_prob,
        "top_positive": top_positive,
        "top_negative": top_negative
    }
