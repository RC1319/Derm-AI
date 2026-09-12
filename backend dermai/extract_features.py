import os
import cv2
import numpy as np
import pandas as pd
from skimage.feature import graycomatrix, graycoprops

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
dataset_path = os.path.join(BASE_DIR, "dataset", "classified")
output_csv = os.path.join(BASE_DIR, "feature_dataset.csv")

features = []
labels = []

def extract_glcm(image):
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    glcm = graycomatrix(gray, [1], [0], 256, symmetric=True, normed=True)

    contrast = float(graycoprops(glcm, 'contrast')[0][0])
    correlation = float(graycoprops(glcm, 'correlation')[0][0])
    energy = float(graycoprops(glcm, 'energy')[0][0])
    homogeneity = float(graycoprops(glcm, 'homogeneity')[0][0])

    return [contrast, correlation, energy, homogeneity]

def extract_vcc(image):
    b, g, r = cv2.split(image)
    vcc_b = float(np.var(b))
    vcc_g = float(np.var(g))
    vcc_r = float(np.var(r))

    return [vcc_b, vcc_g, vcc_r]

print(f"[INFO] Starting feature extraction from: {dataset_path}")

for label in ["benign", "malignant"]:
    folder = os.path.join(dataset_path, label)
    if not os.path.exists(folder):
        print(f"[WARN] Folder not found: {folder}")
        continue

    files = [f for f in os.listdir(folder) if f.lower().endswith(('.jpg', '.jpeg', '.png'))]
    print(f"[INFO] Processing {len(files)} images for class: {label}...")

    count = 0
    for file in files:
        img_path = os.path.join(folder, file)
        image = cv2.imread(img_path)
        if image is None:
            continue

        image = cv2.resize(image, (128, 128))
        glcm_features = extract_glcm(image)
        vcc_features = extract_vcc(image)

        feature = glcm_features + vcc_features
        features.append(feature)
        labels.append(label)
        count += 1

    print(f"[OK] Completed {count} images for class '{label}'.")

columns = ['contrast', 'correlation', 'energy', 'homogeneity', 'vcc_b', 'vcc_g', 'vcc_r']
df = pd.DataFrame(features, columns=columns)
df['label'] = labels

df.to_csv(output_csv, index=False)
print(f"[SUCCESS] Feature dataset saved to: {output_csv} with {len(df)} total samples!")