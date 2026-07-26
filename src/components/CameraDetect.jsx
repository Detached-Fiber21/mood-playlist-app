import { useRef, useState } from "react";
import "./CameraDetect.css";

function CameraDetect({ onMoodDetected, onClose }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [loading, setLoading] = useState(false);
  const [cameraOn, setCameraOn] = useState(false);

  async function startCamera() {
    const s = await navigator.mediaDevices.getUserMedia({ video: true });
    videoRef.current.srcObject = s;
    setStream(s);
    setCameraOn(true);
  }

  function stopCamera() {
    stream?.getTracks().forEach((t) => t.stop());
    setCameraOn(false);
  }

  async function captureAndDetect() {
    setLoading(true);
    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d").drawImage(video, 0, 0);
    const imageData = canvas.toDataURL("image/jpeg");

    try {
      const response = await fetch("http://localhost:5000/detect-mood", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: imageData }),
      });
      const data = await response.json();
      stopCamera();
      onMoodDetected(data.mood);
    } catch (err) {
      console.error("Detection failed:", err);
      alert("Couldn't detect mood. Make sure the Python backend is running!");
    }
    setLoading(false);
  }

  return (
    <div className="camera-overlay">
      <div className="camera-box">
        <h3>📷 Detect Your Mood</h3>
        <p>Let the camera detect how you're feeling!</p>

        <video
          ref={videoRef}
          autoPlay
          className={`camera-feed ${cameraOn ? "visible" : ""}`}
        />
        <canvas ref={canvasRef} style={{ display: "none" }} />

        <div className="camera-buttons">
          {!cameraOn ? (
            <button className="cam-btn" onClick={startCamera}>
              📷 Start Camera
            </button>
          ) : (
            <>
              <button
                className="cam-btn detect"
                onClick={captureAndDetect}
                disabled={loading}
              >
                {loading ? "Detecting..." : "✨ Detect My Mood"}
              </button>
              <button className="cam-btn cancel" onClick={stopCamera}>
                Stop Camera
              </button>
            </>
          )}
          <button className="cam-btn cancel" onClick={() => {
            stopCamera();
            onClose();
          }}>
            ✕ Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default CameraDetect;