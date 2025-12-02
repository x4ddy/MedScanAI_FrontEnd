import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useResult } from "../../context/ResultContext";

function CameraPreview({ capturedImage }) {
  const navigate = useNavigate();
  const { setAnalysisResult } = useResult();
  const [loading, setLoading] = useState(false);

  const sendToServer = async () => {
    setLoading(true);

    // base64 → blob
    const res = await fetch(capturedImage);
    const blob = await res.blob();

    const formData = new FormData();
    formData.append("file", blob, "capture.jpeg");

    const response = await fetch("http://127.0.0.1:5000/analyze", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    setAnalysisResult(data);
    navigate("/results");
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">Preview</h1>

      <img
        src={capturedImage}
        alt="preview"
        className="rounded shadow mb-4"
      />

      <button
        onClick={sendToServer}
        className="px-4 py-2 bg-green-600 text-white rounded"
      >
        {loading ? "Analyzing..." : "Analyze"}
      </button>
    </div>
  );
}

export default CameraPreview;
