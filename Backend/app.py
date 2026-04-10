import os

os.environ["TF_CPP_MIN_LOG_LEVEL"] = "3"

from flask import Flask, jsonify, request
from flask_cors import CORS
import numpy as np
from PIL import Image
import tensorflow as tf
from tensorflow.keras.models import load_model


app = Flask(__name__)
CORS(app)


class LegacySeparableConv2D(tf.keras.layers.SeparableConv2D):
    @classmethod
    def from_config(cls, config):
        config = config.copy()
        config.pop("groups", None)
        config.pop("kernel_initializer", None)
        config.pop("kernel_regularizer", None)
        config.pop("kernel_constraint", None)
        config.pop("bias_initializer", None)
        config.pop("bias_regularizer", None)
        config.pop("bias_constraint", None)
        return super().from_config(config)


BASE_DIR = os.path.dirname(__file__)
MODEL_CANDIDATES = [
    os.path.join(BASE_DIR, "model_xception_fine_tuned.h5"),
    os.path.join(BASE_DIR, "env", "model_xception_fine_tuned.h5"),
]


def get_model_path():
    for candidate in MODEL_CANDIDATES:
        if os.path.exists(candidate):
            return candidate
    raise FileNotFoundError(
        "model_xception_fine_tuned.h5 was not found in Backend/ or Backend/env/."
    )


MODEL_PATH = get_model_path()

model = load_model(
    MODEL_PATH,
    compile=False,
    custom_objects={"SeparableConv2D": LegacySeparableConv2D},
)


class_labels = [
    "early_leaf_spot_1",
    "early_rust_1",
    "healthy_leaf_1",
    "late_leaf_spot_1",
    "nutrition_deficiency",
    "rust_1",
]

disease_info = {
    "early_leaf_spot_1": {
        "name": "Early Leaf Spot",
        "description": "Brown spots with yellow halo caused by fungus.",
        "fertilizer": "Use chlorothalonil or tebuconazole spray.",
    },
    "early_rust_1": {
        "name": "Early Rust",
        "description": "Reddish pustules on leaves reducing yield.",
        "fertilizer": "Apply mancozeb or hexaconazole.",
    },
    "healthy_leaf_1": {
        "name": "Healthy Leaf",
        "description": "No disease detected. Plant is healthy.",
        "fertilizer": "Maintain proper irrigation and NPK balance.",
    },
    "late_leaf_spot_1": {
        "name": "Late Leaf Spot",
        "description": "Dark spots leading to defoliation.",
        "fertilizer": "Use azoxystrobin fungicide.",
    },
    "nutrition_deficiency": {
        "name": "Nutrient Deficiency",
        "description": "Yellowing due to lack of nutrients.",
        "fertilizer": "Apply NPK fertilizer (19-19-19).",
    },
    "rust_1": {
        "name": "Rust",
        "description": "Orange powder-like spots on leaves.",
        "fertilizer": "Use propiconazole spray.",
    },
}


@app.get("/health")
def health():
    return jsonify({"status": "ok", "model_path": MODEL_PATH})


@app.post("/predict")
def predict():
    try:
        if "file" not in request.files:
            return jsonify({"error": "No file uploaded"}), 400

        file = request.files["file"]
        image = Image.open(file.stream).convert("RGB")
        image = image.resize((224, 224))

        image_array = np.array(image) / 255.0
        image_array = np.expand_dims(image_array, axis=0)

        predictions = model.predict(image_array)
        predicted_class = int(np.argmax(predictions))
        confidence = float(np.max(predictions))

        label_key = class_labels[predicted_class]
        info = disease_info[label_key]

        return jsonify(
            {
                "prediction": label_key,
                "disease": info["name"],
                "description": info["description"],
                "fertilizer": info["fertilizer"],
                "confidence": round(confidence * 100, 2),
            }
        )
    except Exception as exc:
        return jsonify({"error": str(exc)}), 500


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "5000"))
    app.run(host="0.0.0.0", port=port, debug=False)
