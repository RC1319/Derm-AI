import os
import cv2
import numpy as np
import pandas as pd
import pickle
from skimage.feature import graycomatrix, graycoprops

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "skin_model.pkl")

# Load trained model
try:
    with open(MODEL_PATH, "rb") as f:
        model = pickle.load(f)
    print(f"[OK] Model loaded successfully from {MODEL_PATH}")
except Exception as e:
    model = None
    print(f"[ERROR] Failed to load model: {e}")

FEATURE_COLUMNS = ['contrast', 'correlation', 'energy', 'homogeneity', 'vcc_b', 'vcc_g', 'vcc_r']

def extract_features(image_input):
    """
    Extracts GLCM and Color Variance features from an image.
    Supports either image file path (str) or loaded numpy image array.
    """
    if isinstance(image_input, str):
        if not os.path.exists(image_input):
            print(f"[ERROR] Image file '{image_input}' not found.")
            return None
        image = cv2.imread(image_input)
    elif isinstance(image_input, np.ndarray):
        image = image_input
    else:
        print("[ERROR] Invalid image input type.")
        return None

    if image is None or image.size == 0:
        print("[ERROR] Image could not be loaded or is empty.")
        return None

    # Resize to standard size used during training
    image = cv2.resize(image, (128, 128))

    # GLCM Texture Features
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    glcm = graycomatrix(gray, distances=[1], angles=[0], levels=256, symmetric=True, normed=True)

    contrast = float(graycoprops(glcm, 'contrast')[0, 0])
    correlation = float(graycoprops(glcm, 'correlation')[0, 0])
    energy = float(graycoprops(glcm, 'energy')[0, 0])
    homogeneity = float(graycoprops(glcm, 'homogeneity')[0, 0])

    # Color Variance Features (B, G, R)
    b, g, r = cv2.split(image)
    vcc_b = float(np.var(b))
    vcc_g = float(np.var(g))
    vcc_r = float(np.var(r))

    feature_values = [contrast, correlation, energy, homogeneity, vcc_b, vcc_g, vcc_r]
    
    # Return as DataFrame matching trained model columns
    features_df = pd.DataFrame([feature_values], columns=FEATURE_COLUMNS)
    return features_df

def predict_disease(image_input):
    """
    Runs classification prediction on the given skin lesion image.
    Returns structured analysis dictionary.
    """
    if model is None:
        return {
            "error": "Model is not loaded.",
            "lesionType": "Unknown",
            "riskLevel": "Unknown",
            "confidence": 0,
            "details": []
        }

    features_df = extract_features(image_input)
    if features_df is None:
        return {
            "error": "Failed to extract features from image.",
            "lesionType": "Unknown",
            "riskLevel": "Unknown",
            "confidence": 0,
            "details": []
        }

    # Prediction
    prediction = model.predict(features_df)[0]
    probabilities = model.predict_proba(features_df)[0]
    classes = list(model.classes_)

    # Map classes to indices
    benign_idx = classes.index('benign') if 'benign' in classes else 0
    malignant_idx = classes.index('malignant') if 'malignant' in classes else 1

    benign_prob = float(probabilities[benign_idx] * 100)
    malignant_prob = float(probabilities[malignant_idx] * 100)

    is_malignant = (prediction == 'malignant' or str(prediction) == '1')

    if is_malignant:
        lesion_type = "Malignant (Melanoma Risk Detected)"
        risk_level = "High" if malignant_prob > 70 else "Medium"
        confidence = round(malignant_prob, 1)
        recommendation = "High risk detected. We strongly advise scheduling a clinical consultation and biopsy evaluation with a certified dermatologist immediately."
    else:
        lesion_type = "Benign (Normal / Non-Cancerous)"
        risk_level = "Low"
        confidence = round(benign_prob, 1)
        recommendation = "The lesion exhibits benign, non-cancerous features. Continue regular skin self-examinations and seek medical review if you notice changes in size, shape, or color."

    return {
        "result": "Malignant" if is_malignant else "Benign",
        "lesionType": lesion_type,
        "riskLevel": risk_level,
        "confidence": confidence,
        "details": [
            {"label": "Benign Lesion", "value": round(benign_prob, 1)},
            {"label": "Malignant Melanoma", "value": round(malignant_prob, 1)}
        ],
        "recommendation": recommendation
    }

if __name__ == "__main__":
    test_file = os.path.join(BASE_DIR, "dataset", "classified", "benign", "ISIC_0000001.jpg")
    print(f"Testing prediction on: {test_file}")
    output = predict_disease(test_file)
    print("\nPrediction Result:")
    for k, v in output.items():
        print(f"  {k}: {v}")