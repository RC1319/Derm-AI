# Derm-AI
Derm AI : Skin lesion detection using image processing and binary classification 
# DermAI – AI-Powered Skin Lesion Classification

DermAI is an AI-powered skin lesion classification web application designed to assist in the preliminary analysis of skin lesion images. The project uses machine learning and image processing techniques to classify skin lesions and provide prediction results through a user-friendly web interface.

> **Disclaimer:** DermAI is an educational and research project. It is not a medical diagnostic tool. Predictions should not replace professional medical advice or examination by a qualified dermatologist.

## Features

* Upload skin lesion images through a web interface.
* Process and analyze images using computer vision techniques.
* Extract meaningful image features for classification.
* Classify skin lesion images into benign or malignant categories.
* Display prediction results through a web interface.
* Machine learning-based image classification.
* Flask backend for handling image uploads and predictions.

## Tech Stack

### Frontend

* HTML
* CSS
* JavaScript

### Backend

* Python
* Flask
* NumPy
* OpenCV
* Pandas

### Machine Learning

* Scikit-learn
* TensorFlow / Keras
* Support Vector Machine (SVM)
* Random Forest
* GLCM (Gray-Level Co-occurrence Matrix) features

### Dataset

* ISIC 2016 Original Dataset
* Skin lesion images
* Ground-truth labels for benign and malignant classification

## Project Workflow

```text
User Uploads Skin Lesion Image
              ↓
       Flask Backend
              ↓
       Image Preprocessing
              ↓
       Feature Extraction
              ↓
      Trained ML Model
              ↓
    Benign / Malignant Prediction
              ↓
       Result on Web Interface
```

## Project Structure

```text
DermAI/
│
├── backend/
│   ├── app.py
│   ├── predict.py
│   ├── train_model.py
│   ├── skin_model.h5
│   └── skin_model.pkl
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── dataset/
│   └── ISIC 2016 Dataset
│
├── requirements.txt
└── README.md
```

*Note: Update the folder structure according to your actual GitHub repository.*

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/RC1319/dermai-skin-welcome.git
```

```bash
cd dermai-skin-welcome
```

### 2. Create a Virtual Environment

```bash
python -m venv venv
```

Activate the environment on Windows:

```bash
venv\Scripts\activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the Flask Backend

```bash
python app.py
```

The backend will run locally at:

```text
http://127.0.0.1:5000
```

### 5. Open the Application

Open the frontend in your browser and upload a skin lesion image to view the prediction result.

## Machine Learning Approach

DermAI uses image processing and machine learning techniques to analyze skin lesion images.

### Image Preprocessing

* Image resizing
* Image normalization
* Image preparation for model input

### Feature Extraction

* GLCM texture features
* Color and image-based features

### Classification

The project explores machine learning models such as:

* Support Vector Machine (SVM)
* Random Forest
* TensorFlow / Keras models

The selected trained model is used to generate the final classification result.

## Dataset

The project uses the ISIC 2016 Original Dataset for skin lesion classification.

The dataset contains dermoscopic skin lesion images and corresponding ground-truth labels.

The classification task is:

* **Benign:** Non-malignant skin lesion.
* **Malignant:** Malignant skin lesion.

Dataset source: [ISIC Archive](https://www.isic-archive.com/)

## Future Enhancements

* Improve model accuracy and generalization.
* Add confidence scores to prediction results.
* Support additional skin lesion categories.
* Improve frontend design and user experience.
* Deploy the application online.
* Add model performance metrics and visualizations.
* Explore deep learning-based image classification.

## Project Purpose

DermAI was developed as an academic AI/ML project to explore the application of computer vision and machine learning in healthcare-related image analysis.

The project focuses on understanding image preprocessing, feature extraction, model training, and deploying predictions through a web application.

## Disclaimer

This project is intended for educational and research purposes only. It does not provide medical diagnosis or treatment recommendations. Always consult a qualified healthcare professional for medical concerns.

## Author

**Rashi Choukade**

B.Tech Computer Science Engineering
Medi-Caps University

GitHub: [RC1319](https://github.com/RC1319)

