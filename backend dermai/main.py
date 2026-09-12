from fastapi import FastAPI, UploadFile, File
import tensorflow as tf
import numpy as np
from PIL import Image

app = FastAPI()

model = tf.keras.models.load_model("skin_model.h5")

class_names = ["acne","eczema","psoriasis"]  # change according to dataset folders

@app.get("/")
def home():
    return {"message": "DermAI Backend Running"}

@app.post("/predict")
async def predict(file: UploadFile = File(...)):

    image = Image.open(file.file).resize((224,224))
    img_array = np.array(image)/255.0
    img_array = np.expand_dims(img_array, axis=0)

    prediction = model.predict(img_array)

    result = class_names[np.argmax(prediction)]

    return {"prediction": result}