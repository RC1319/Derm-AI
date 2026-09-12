from tensorflow.keras.preprocessing.image import ImageDataGenerator, img_to_array, load_img
import os
import numpy as np

# Path to malignant folder
folder = r"C:\Users\Rashi Choukade\Desktop\minor project frontend\backend dermai\dataset\classified\malignant"

datagen = ImageDataGenerator(
    rotation_range=30,
    zoom_range=0.2,
    horizontal_flip=True,
    vertical_flip=True,
    shear_range=0.2,
    fill_mode='nearest'
)

for img_name in os.listdir(folder):

    img_path = os.path.join(folder, img_name)

    img = load_img(img_path)
    x = img_to_array(img)
    x = np.expand_dims(x, axis=0)

    i = 0
    for batch in datagen.flow(
        x,
        batch_size=1,
        save_to_dir=folder,
        save_prefix='aug',
        save_format='jpg'
    ):
        i += 1
        if i > 5:   # generate 5 new images
            break