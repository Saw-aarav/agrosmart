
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
        <span>AI-Powered Smart Agriculture</span>
      </nav>

      <main className="container">

        <section className="hero">
          <h1>Plant Disease Detection</h1>
          <p>
            Upload a plant leaf image and let AI help identify
            possible plant diseases.
          </p>
        </section>

        <section className="upload-card">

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
