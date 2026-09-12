import pandas as pd
import os
import shutil

csv_path = "dataset/ISIC2018_Task3_Training_GroundTruth.csv"
image_folder = "dataset/images"

df = pd.read_csv(csv_path)

classes = ['MEL','NV','BCC','AKIEC','BKL','DF','VASC']

for c in classes:
    os.makedirs(f"dataset/train/{c}", exist_ok=True)

for index,row in df.iterrows():

    image_name = row['image'] + ".jpg"

    for c in classes:
        if row[c] == 1:

            src = os.path.join(image_folder,image_name)
            dst = os.path.join("dataset/train",c,image_name)

            if os.path.exists(src):
                shutil.copy(src,dst)

print("Dataset prepared successfully")
