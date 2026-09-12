import os
import pandas as pd
from feature_extraction import extract_glcm_features, extract_vcc_features

image_folder = "dataset/images"
metadata = pd.read_csv("dataset/metadata.csv")

# class mapping
label_map = {
    "akiec":0,
    "bcc":1,
    "bkl":2,
    "df":3,
    "mel":4,
    "nv":5,
    "vasc":6
}

data = []

for index,row in metadata.iterrows():

    image_name = row["image_id"] + ".jpg"
    label = row["dx"]

    image_path = os.path.join(image_folder,image_name)

    if os.path.exists(image_path):

        glcm = extract_glcm_features(image_path)
        vcc = extract_vcc_features(image_path)

        features = glcm + vcc

        features.append(label_map[label])

        data.append(features)

columns = [
    "contrast",
    "correlation",
    "energy",
    "homogeneity",
    "r_var",
    "g_var",
    "b_var",
    "label"
]

df = pd.DataFrame(data,columns=columns)

df.to_csv("feature_dataset.csv",index=False)

print("Dataset created successfully")
print("Total samples:",len(df))