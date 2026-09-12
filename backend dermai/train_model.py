import os
import pickle
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split, cross_val_score, StratifiedKFold
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix,
    roc_auc_score,
    precision_score,
    recall_score,
    f1_score,
)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
dataset_file = os.path.join(BASE_DIR, "feature_dataset.csv")
model_output = os.path.join(BASE_DIR, "skin_model.pkl")

print(f"[INFO] Loading dataset from {dataset_file}...")
data = pd.read_csv(dataset_file)
print(f"[INFO] Dataset Shape: {data.shape}")
print(f"[INFO] Class Counts:\n{data['label'].value_counts()}\n")

# Split features and label
X = data.drop("label", axis=1)
y = data["label"]

# Map labels to numeric for ROC AUC: benign -> 0, malignant -> 1
y_num = y.map({"benign": 0, "malignant": 1})

# Stratified Train-Test Split (80% train, 20% test)
X_train, X_test, y_train, y_test, y_train_num, y_test_num = train_test_split(
    X, y, y_num, test_size=0.20, random_state=42, stratify=y
)

print(f"[INFO] Training set size: {len(X_train)} | Test set size: {len(X_test)}")

# Configure Optimized Classifier with balanced class weights
model = RandomForestClassifier(
    n_estimators=150,
    max_depth=14,
    min_samples_split=4,
    min_samples_leaf=2,
    class_weight="balanced",
    random_state=42,
    n_jobs=-1
)

# Cross-Validation
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
cv_scores = cross_val_score(model, X_train, y_train, cv=cv, scoring="accuracy")
print(f"[INFO] 5-Fold Cross-Validation Accuracy: {np.mean(cv_scores):.4f} (+/- {np.std(cv_scores):.4f})")

# Fit model
model.fit(X_train, y_train)

# Predictions on Test set
y_pred = model.predict(X_test)
y_pred_proba = model.predict_proba(X_test)[:, list(model.classes_).index('malignant')]

# Evaluation Metrics
acc = accuracy_score(y_test, y_pred)
prec = precision_score(y_test, y_pred, pos_label='malignant')
rec = recall_score(y_test, y_pred, pos_label='malignant')
f1 = f1_score(y_test, y_pred, pos_label='malignant')
roc_auc = roc_auc_score(y_test_num, y_pred_proba)
cm = confusion_matrix(y_test, y_pred, labels=['benign', 'malignant'])

print("\n" + "=" * 50)
print("              MODEL PERFORMANCE REPORT            ")
print("=" * 50)
print(f"Accuracy:        {acc * 100:.2f}%")
print(f"Malignant Prec:  {prec * 100:.2f}%")
print(f"Malignant Recall:{rec * 100:.2f}%")
print(f"F1-Score:        {f1 * 100:.2f}%")
print(f"ROC-AUC Score:   {roc_auc * 100:.2f}%")
print("\nConfusion Matrix (Benign vs Malignant):")
print(f"   [TN: {cm[0][0]:3d} | FP: {cm[0][1]:3d}]")
print(f"   [FN: {cm[1][0]:3d} | TP: {cm[1][1]:3d}]")
print("\nDetailed Classification Report:")
print(classification_report(y_test, y_pred, target_names=['benign', 'malignant']))
print("=" * 50)

# Feature Importance
print("\nFeature Importances:")
importances = pd.Series(model.feature_importances_, index=X.columns).sort_values(ascending=False)
for feat, imp in importances.items():
    print(f"  - {feat:12s}: {imp * 100:.2f}%")

# Save model
with open(model_output, "wb") as f:
    pickle.dump(model, f)

print(f"\n[SUCCESS] Trained model successfully saved to: {model_output}")