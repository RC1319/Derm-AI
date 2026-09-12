from feature_extraction import extract_glcm_features, extract_vcc_features

image_path = "dataset/acne/img1.jpg"

glcm = extract_glcm_features(image_path)
vcc = extract_vcc_features(image_path)

print("GLCM Features:", glcm)
print("VCC Features:", vcc)