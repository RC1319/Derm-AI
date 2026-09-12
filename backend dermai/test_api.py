import os
import requests

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
image_path = os.path.join(BASE_DIR, "dataset", "classified", "benign", "ISIC_0000001.jpg")

url = "http://127.0.0.1:5000/predict"

if os.path.exists(image_path):
    with open(image_path, "rb") as f:
        files = {"image": f}
        response = requests.post(url, files=files)
        print("Status Code:", response.status_code)
        print("Response:", response.json())
else:
    print("Test image not found at:", image_path)