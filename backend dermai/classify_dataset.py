import pandas as pd
import shutil
import os

data = pd.read_csv("ISIC_2016_Training_GroundTruth.csv")

source_folder = "dataset/images"
benign_folder = "dataset/classified/benign"
malignant_folder = "dataset/classified/malignant"

os.makedirs(benign_folder, exist_ok=True)
os.makedirs(malignant_folder, exist_ok=True)

for index, row in data.iterrows():

    image_name = row[0] + ".jpg"
    label = row[1]

    source = os.path.join(source_folder, image_name)

    if label == "benign":
        destination = os.path.join(benign_folder, image_name)
    else:
        destination = os.path.join(malignant_folder, image_name)

    shutil.copy(source, destination)

print("Dataset classified successfully")