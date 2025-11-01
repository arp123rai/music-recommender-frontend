import { useEffect, useRef } from "react";
import * as faceapi from "face-api.js";

const faceToMoodMap = {
  happy: "love",
  sad: "sad",
  angry: "angry",
  fearful: "sad",
  disgusted: "angry",
  surprised: "happy",
  neutral: "all",
  surprised: "relax",
};

function FaceEmotion({ onDetect }) {
  const videoRef = useRef(null);

  // ✅ Start camera fast
  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
        });
        videoRef.current.srcObject = stream;
      } catch (err) {
        console.error("Camera error:", err);
      }
    };
    startCamera();
  }, []);

  // ✅ Fast & continuous face detection
  useEffect(() => {
    let animationId;

    const detectFace = async () => {
      if (!videoRef.current || videoRef.current.paused) {
        animationId = requestAnimationFrame(detectFace);
        return;
      }

      const detections = await faceapi
        .detectSingleFace(
          videoRef.current,
          new faceapi.TinyFaceDetectorOptions()
        )
        .withFaceExpressions();

      if (detections?.expressions) {
        const sorted = Object.entries(detections.expressions).sort(
          (a, b) => b[1] - a[1]
        );
        const topEmotion = sorted[0][0];
        const mappedMood = faceToMoodMap[topEmotion] || "happy";

        console.log("🎭 Detected:", topEmotion, "➡ Mood:", mappedMood);

        onDetect(mappedMood); // 💥 Turant mood bhejna
      }

      animationId = requestAnimationFrame(detectFace); // 🔁 fast loop
    };

    animationId = requestAnimationFrame(detectFace);
    return () => cancelAnimationFrame(animationId);
  }, [onDetect]);

  return (
    <div style={{ textAlign: "center", marginTop: "1rem" }}>
      <div
        style={{
          display: "inline-block",
          padding: "10px",
          background: "#0288d1",
          borderRadius: "12px",
          boxShadow: "0 0 15px rgba(0,0,0,0.3)",
        }}
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          width="300"
          height="225"
          style={{
            borderRadius: "10px",
            border: "3px solid #fff",
            boxShadow: "0 0 10px rgba(0,0,0,0.5)",
          }}
        />
      </div>
      <p style={{ color: "#555", marginTop: "0.5rem", fontWeight: "500" }}>
        😎 Look at the camera — mood detecting in real time!
      </p>
    </div>
  );
}

export default FaceEmotion;
