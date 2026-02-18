import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


function Detect() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Handle file selection
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) setFile(selectedFile);
  };

  // Generate preview for images/videos
  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }

    if (file.type.startsWith("image/")) {
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    } else if (file.type.startsWith("video/")) {
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    } else {
      setPreview(null);
    }
  }, [file]);

  // Handle analyze button click
  const handleDetect = async () => {
    if (!file) return;
    setLoading(true);

    const formData = new FormData();
    formData.append("media", file);

    try {
      const response = await fetch("http://localhost:8000/api/detect", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      navigate("/result", {
        state: {
          result: data.result,
          confidence: data.confidence,
        },
      });
    } catch (err) {
      console.error("Detection error:", err);
      alert("Something went wrong! Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="detect-page-wrapper">
        <div className="detect-container">
          <header className="detect-header">
            <h1 className="detect-title">Deepfake Detection</h1>
            <p className="detect-subtitle">
              Upload an image or video to analyze for deepfake manipulation
            </p>
          </header>

          <div className="upload-section">
            <div className="upload-box-container">
              {!preview && (
                <>
                  <svg
                    className="upload-icon-svg"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                    />
                  </svg>
                  <h2>Drop your file here</h2>
                  <p>or click to browse from your device</p>
                </>
              )}

              {preview && file.type.startsWith("image/") && (
                <img src={preview} alt="Preview" className="image-preview" />
              )}

              {preview && file.type.startsWith("video/") && (
                <video
                  src={preview}
                  className="video-preview"
                  controls
                />
              )}

              <label htmlFor="file-upload" className="choose-file-btn">
                Choose File
              </label>
              <input
                id="file-upload"
                type="file"
                accept="image/*,video/*"
                hidden
                onChange={handleFileChange}
              />

              {file && !preview && (
                <p className="file-name">{file.name}</p>
              )}
            </div>
          </div>

          {loading && <p className="loading-text">Analyzing… please wait</p>}

          {file && !loading && (
            <button className="detect-btn" onClick={handleDetect}>
              Analyze Media
            </button>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Detect;
