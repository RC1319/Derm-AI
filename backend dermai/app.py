import os
import base64
import uuid
import numpy as np
import cv2
from flask import Flask, request, jsonify
from flask_cors import CORS
from predict import predict_disease

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UPLOADS_DIR = os.path.join(BASE_DIR, "uploads")
os.makedirs(UPLOADS_DIR, exist_ok=True)

app = Flask(__name__)
# Enable CORS for frontend clients (React/Vite)
CORS(app, resources={r"/*": {"origins": "*"}})

@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "status": "online",
        "service": "DermAI Cancer Detection API",
        "endpoints": {
            "/predict": "POST - Upload an image file (multipart 'image') or JSON with base64 'image'"
        }
    })

@app.route("/predict", methods=["POST"])
def predict():
    try:
        filepath = None

        # 1. Check if file is uploaded as multipart/form-data
        if "image" in request.files:
            file = request.files["image"]
            if file.filename != "":
                filename = f"{uuid.uuid4().hex}_{file.filename}"
                filepath = os.path.join(UPLOADS_DIR, filename)
                file.save(filepath)

        # 2. Check if image is provided as JSON base64
        elif request.is_json:
            data = request.get_json()
            if data and "image" in data:
                image_data = data["image"]
                # Strip base64 header if present (e.g. data:image/jpeg;base64,...)
                if "," in image_data:
                    image_data = image_data.split(",", 1)[1]
                
                decoded = base64.b64decode(image_data)
                filename = f"{uuid.uuid4().hex}.jpg"
                filepath = os.path.join(UPLOADS_DIR, filename)
                with open(filepath, "wb") as f:
                    f.write(decoded)

        if not filepath or not os.path.exists(filepath):
            return jsonify({
                "error": "No valid image provided. Please send a file or base64 image data."
            }), 400

        # Run prediction
        result = predict_disease(filepath)

        # Clean up temporary uploaded file if desired or keep in uploads
        # (keeping for diagnostic log)

        return jsonify(result), 200

    except Exception as e:
        return jsonify({
            "error": f"Server error processing image: {str(e)}"
        }), 500

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    print(f"[INFO] Starting DermAI Flask Server on port {port}")
    app.run(host="0.0.0.0", port=port, debug=False)