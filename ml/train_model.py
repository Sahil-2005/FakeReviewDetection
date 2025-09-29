# ml/train_model.py
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, accuracy_score
import joblib
import json
import os

# === CONFIG ===
DATA_PATH = "./sample_data.csv"   # path to your labeled data CSV
MODEL_DIR = "./artifacts"
os.makedirs(MODEL_DIR, exist_ok=True)

# CSV should have columns: "text" and "label" (label: 1 = fake, 0 = genuine)
df = pd.read_csv(DATA_PATH)

# Basic text cleaning (you can extend)
df['text'] = df['text'].astype(str).str.replace(r'\s+', ' ', regex=True).str.strip()

X = df['text'].values
y = df['label'].astype(int).values

print("Dataset size:", len(X))
# print("Class distribution:", y.value_counts())
import numpy as np
(unique, counts) = np.unique(y, return_counts=True)
print("Class distribution:", dict(zip(unique, counts)))



# Split (stratify if class imbalance)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.15, random_state=42, stratify=y)

# Vectorizer
vectorizer = TfidfVectorizer(max_features=5000, ngram_range=(1,2), min_df=2)
X_train_tfidf = vectorizer.fit_transform(X_train)
X_test_tfidf = vectorizer.transform(X_test)

# Model
clf = LogisticRegression(max_iter=1000, class_weight='balanced', solver='liblinear')
clf.fit(X_train_tfidf, y_train)

# Eval
y_pred = clf.predict(X_test_tfidf)
acc = accuracy_score(y_test, y_pred)
print("Test accuracy:", acc)
print(classification_report(y_test, y_pred))

# Save artifacts
joblib.dump(vectorizer, os.path.join(MODEL_DIR, "vectorizer.joblib"))
joblib.dump(clf, os.path.join(MODEL_DIR, "model.joblib"))

# Save feature names and coefficients for explanation
feature_names = vectorizer.get_feature_names_out().tolist()
coefs = clf.coef_[0].tolist()  # shape (n_features,) ; positive => predicts label=1 (fake)
feat_info = [{"feature": f, "coef": c} for f, c in zip(feature_names, coefs)]

with open(os.path.join(MODEL_DIR, "feature_coefs.json"), "w", encoding="utf-8") as f:
    json.dump(feat_info, f, ensure_ascii=False)

print("Saved model artifacts to", MODEL_DIR)
