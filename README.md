
# 🌱 AgroSmart – AI-Powered Smart Agriculture System

AgroSmart is an AI-powered smart agriculture platform designed to help farmers make better farming decisions using Machine Learning and Computer Vision.

The project aims to provide intelligent crop recommendations, plant disease detection, and other smart farming solutions through a simple web interface.

## 🚀 Features

### 1. Crop Recommendation
- Uses a Random Forest classification model.
- Recommends suitable crops based on soil nutrients and environmental conditions.
- Inputs: Nitrogen (N), Phosphorus (P), Potassium (K), temperature, humidity, pH, and rainfall.
- Model accuracy: approximately 99.55% on the project's test dataset.

### 2. Plant Disease Detection
- Uses a fine-tuned MobileNetV2 deep learning model.
- Accepts a leaf image as input.
- Predicts the plant disease class and confidence score.
- Supports 15 classes from the PlantVillage dataset.
- Integrated with the FastAPI backend and React frontend.

### 3. Planned Features
- Weather information and suggestions.
- Smart irrigation recommendations.
- Crop yield prediction.

## 🛠️ Tech Stack

**Machine Learning & Deep Learning**
- Python
- Scikit-learn
- PyTorch
- Torchvision
- Pandas, NumPy

**Backend**
- FastAPI
- Uvicorn
- Pillow

**Frontend**
- React
- Vite
- JavaScript
- CSS

## 📁 Project Structure

```text
agrosmart/
│
├── backend/
│   └── main.py
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
├── models/
│   ├── crop_recommendation/
│   └── plant_disease/
│
├── notebooks/
├── data/
├── requirements.txt
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites
- Python 3.10 or later
- Node.js and npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Saw-aarav/agrosmart.git
cd agrosmart
```

### 2. Set up the Python environment

```bash
python -m venv .venv
```

Activate it on Windows:

```powershell
.venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Add the Plant Disease Model

The trained model checkpoint is not included in this GitHub repository.

Place the checkpoint at:

```text
models/plant_disease/mobilenetv2_finetuned_colorjitter.pth
```

The backend requires this file to start successfully.

### 4. Run the Backend

Open a terminal:

```bash
cd backend
python -m uvicorn main:app --reload
```

Backend URL:

http://127.0.0.1:8000

API documentation:

http://127.0.0.1:8000/docs

### 5. Run the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend:

http://localhost:5173

Keep both frontend and backend terminals running while using the application.

## 📊 Model Performance

| Model | Algorithm | Result |
|---|---|---:|
| Crop Recommendation | Random Forest | 99.55% test accuracy |
| Plant Disease Detection | MobileNetV2 | 97.32% test accuracy |

*Results are from the project's evaluation datasets. Performance on real-world farm images may differ.*

## 🔮 Future Improvements

- Integrate crop recommendation into the React dashboard.
- Add weather-based farming suggestions.
- Develop smart irrigation recommendations.
- Add crop yield prediction.
- Deploy the frontend and backend for public access.

## ⚠️ Disclaimer

AgroSmart provides AI-generated predictions for informational purposes. Farmers should consider local agricultural conditions and expert advice before making important farming decisions.

## 👨‍💻 Author

**Aarav Saw**

GitHub: https://github.com/Saw-aarav
