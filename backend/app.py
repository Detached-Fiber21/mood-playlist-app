from flask import Flask, request, jsonify
from flask_cors import CORS
import base64
import numpy as np
import cv2
from deepface import DeepFace

app = Flask(__name__)
CORS(app)

# Map DeepFace emotions to our app moods
emotion_to_mood = {
    "happy":    "happy",
    "sad":      "sad",
    "angry":    "angry",
    "fear":     "calm",
    "disgust":  "angry",
    "surprise": "energetic",
    "neutral":  "focused",
}

@app.route("/detect-mood", methods=["POST"])
def detect_mood():
    try:
        data = request.get_json()
        image_data = data["image"]

        # Decode base64 image
        image_bytes = base64.b64decode(image_data.split(",")[1])
        np_arr = np.frombuffer(image_bytes, np.uint8)
        frame = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)

        # Analyze with DeepFace
        result = DeepFace.analyze(
            frame,
            actions=["emotion"],
            enforce_detection=False
        )

        emotion = result[0]["dominant_emotion"]
        mood = emotion_to_mood.get(emotion, "happy")

        return jsonify({ "mood": mood, "emotion": emotion })

    except Exception as e:
        print("Error:", e)
        return jsonify({ "mood": "happy", "emotion": "unknown" })

if __name__ == "__main__":
    app.run(debug=True, port=5000)