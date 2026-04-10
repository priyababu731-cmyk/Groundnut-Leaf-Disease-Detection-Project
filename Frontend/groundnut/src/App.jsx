import { useState, useCallback } from 'react';
import './App.css';
import axios from 'axios';
import { useDropzone } from 'react-dropzone';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function App() {
  const [image, setImage] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    if (rejectedFiles.length > 0) {
      setError('Please upload a valid image file (JPG, PNG, WebP) under 5MB');
      return;
    }

    const file = acceptedFiles[0];
    if (file) {
      setSelectedFile(file);
      setError('');
      setResult(null);

      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': [],
      'image/png': [],
      'image/jpg': [],
      'image/webp': []
    },
    maxSize: 5 * 1024 * 1024, // 5MB
    multiple: false
  });

  const handleClear = () => {
    setImage(null);
    setSelectedFile(null);
    setResult(null);
    setError('');
  };

  const handlePredict = async () => {
    if (!selectedFile) {
      setError('Please upload an image first!');
      return;
    }

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      setLoading(true);
      setError('');

      const response = await axios.post(`${API_URL}/predict`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 30000
      });

      const prediction = response.data.prediction;
      const disease = response.data.disease;
      const description = response.data.description;
      const fertilizer = response.data.fertilizer;
      const confidence = response.data.confidence;

      setResult({
        prediction,
        disease,
        description,
        fertilizer,
        confidence: parseFloat(confidence).toFixed(2)
      });
    } catch (error) {
      console.error('Error during prediction:', error);
      if (error.response?.status === 400) {
        setError('Invalid image format. Please upload a clear plant leaf image.');
      } else if (error.code === 'ECONNABORTED') {
        setError('Request timeout. Backend server may be offline.');
      } else {
        setError('Backend error. Please ensure the Flask server is running on port 5000.');
      }
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <main className="content-section">
        <h1 className="main-title">Plant Disease Detection for Groundnut</h1>
        <div className="image-upload-container">
          {image && (
            <div className="image-preview-wrapper">
              <img src={image} alt="Uploaded" className="uploaded-image" />
              <button className="clear-button" onClick={handleClear}>✕ Clear</button>
            </div>
          )}
          
          <div 
            {...getRootProps()} 
            className={`file-upload-area ${image ? 'has-image' : ''} ${isDragActive ? 'drag-active' : ''}`}
          >
            <input {...getInputProps()} />
            <div className="file-label">
              <span className="upload-icon">📸</span>
              <span>{isDragActive ? 'Drop the image here...' : 'Click to upload or drag & drop'}</span>
              <span className="file-hint">PNG, JPG, WebP up to 5MB</span>
            </div>
          </div>

          {error && <div className="error-message">❌ {error}</div>}

          <button 
            className="predict-button" 
            onClick={handlePredict}
            disabled={!selectedFile || loading}
          >
            {loading ? (
              <>
                <span className="spinner"></span> Analyzing...
              </>
            ) : (
              '🔍 Predict Disease'
            )}
          </button>
        </div>

        {result && (
          <div className="result-container">
            <div className="result-card">
              <h2 className="disease-name">{result.disease}</h2>
              
              <div className="confidence-bar">
                <div className="confidence-label">
                  Confidence Score: <strong>{result.confidence}%</strong>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{width: `${result.confidence}%`}}
                  ></div>
                </div>
              </div>

              <div className="info-section">
                <h3>📋 Description</h3>
                <p className="disease-description">{result.description}</p>
              </div>

              <div className="info-section">
                <h3>💊 Recommended Treatment</h3>
                <p className="treatment-text">{result.fertilizer}</p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
