
import { useState } from 'react'
import './App.css'

function App() {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Handle image selection
  const handleImageChange = (event) => {
    const selectedFile = event.target.files[0]

    if (selectedFile) {
      setFile(selectedFile)
      setPreview(URL.createObjectURL(selectedFile))
      setResult(null)
      setError('')
    }
  }

  // Send image to FastAPI backend
  const handlePredict = async () => {
    if (!file) {
      setError('Please upload a leaf image first.')
      return
    }

    setLoading(true)
    setError('')
    setResult(null)

    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/predict',
        {
          method: 'POST',
          body: formData
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Prediction failed')
      }

      setResult(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">

      <nav className="navbar">
        <h2>🌱 AgroSmart</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#disease-detection">Disease Detection</a>
        </div>
      </nav>

      <main className="container">
        <section className="hero" id="home">
          <h1>Smart Farming Starts Here 🌱</h1>

          <p>
            Empowering farmers with Artificial Intelligence
            and Machine Learning.
          </p>

          <p>
            Make smarter farming decisions with AgroSmart.
          </p>
        </section>

        <section className="features" id="features">

          <div className="feature-card">
            <span>🌾</span>
            <h3>Crop Recommendation</h3>
            <p>Find suitable crops using soil and weather data.</p>
          </div>

          <div className="feature-card">
            <span>🍃</span>
            <h3>Plant Disease Detection</h3>
            <p>Identify possible plant diseases using AI.</p>
          </div>

          <div className="feature-card">
            <span>🌤️</span>
            <h3>Weather Information</h3>
            <p>Get weather information for farming decisions.</p>
          </div>

          <div className="feature-card">
            <span>💧</span>
            <h3>Smart Irrigation</h3>
            <p>Plan irrigation according to crop requirements.</p>
          </div>

        </section>

        <section className="upload-card" id="disease-detection">  
          <h2>Upload Leaf Image</h2>

          <label htmlFor="image-upload" className="upload-area">
            {preview ? (
              <img src={preview} alt="Selected plant leaf" />
            ) : (
              <>
                <span className="upload-icon">📷</span>
                <p>Click here to select a leaf image</p>
                <small>Supported formats: JPG, JPEG, PNG</small>
              </>
            )}
          </label>

          <input
            id="image-upload"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />

          <button
            onClick={handlePredict}
            disabled={!file || loading}
          >
            {loading ? 'Analyzing Image...' : 'Predict Disease'}
          </button>

          {error && (
            <p className="error">{error}</p>
          )}

          {result && (
            <div className="result">
              <h2>Prediction Result</h2>
              <p>
                <strong>Disease:</strong>{' '}
                {result.predicted_disease}
              </p>
              <p>
                <strong>Confidence:</strong>{' '}
                {result.confidence}%
              </p>
              <small>
                AI prediction only. Please verify with an
                agricultural expert before treatment.
              </small>
            </div>
          )}

        </section>

      </main>

      <footer>
        <p>© 2026 AgroSmart | Smart Farming with AI</p>
      </footer>

    </div>
  )
}

export default App
