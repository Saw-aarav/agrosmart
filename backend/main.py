from pathlib import Path
from torchvision import transforms
from fastapi.middleware.cors import CORSMiddleware
import torch
import torch.nn as nn
from torchvision import models
from PIL import Image
from fastapi import FastAPI, File, UploadFile, HTTPException
# Find the main AgroSmart project folder
BASE_DIR = Path(__file__).resolve().parent.parent

# Path to the trained plant disease model
MODEL_PATH = BASE_DIR / "models" / "plant_disease" / "mobilenetv2_finetuned_colorjitter.pth"

# print("Model path:", MODEL_PATH)
# print("Model exists:", MODEL_PATH.exists())
# Load the trained model checkpoint
checkpoint = torch.load(
    MODEL_PATH,
    map_location="cpu",
    weights_only=False
)

# Get the 15 disease class names
class_names = checkpoint["class_names"]


model = models.mobilenet_v2(weights=None)

# Replace the final layer for our 15 disease classes
model.classifier[1] = nn.Linear(
    model.last_channel,
    len(class_names)
)

# print("MobileNetV2 architecture created!")
# Load trained weights into MobileNetV2
model.load_state_dict(checkpoint["model_state_dict"])

# Set model to evaluation mode
model.eval()

# Image preprocessing for prediction
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225]
    )
])

# Function to predict plant disease
def predict_disease(image):
    # Convert image into RGB format
    image = image.convert("RGB")
    # Apply preprocessing
    image_tensor = transform(image)
    # Add batch dimension
    image_tensor = image_tensor.unsqueeze(0)
    # Make prediction
    with torch.no_grad():
        outputs = model(image_tensor)
        probabilities = torch.softmax(outputs, dim=1)
        confidence, predicted_index = torch.max(probabilities, dim=1)
    # Get predicted disease name
    disease = class_names[predicted_index.item()]
    # Convert confidence into percentage
    confidence = confidence.item() * 100
    return disease, round(confidence, 2)
# print("Prediction function created successfully!")
# Create FastAPI application
app = FastAPI(
    title="AgroSmart API",
    description="AI-powered Plant Disease Detection API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# Home route
@app.get("/")
def home():
    return {
        "message": "Welcome to AgroSmart API!",
        "status": "Backend is running successfully"
    }

# Plant disease prediction API
@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    try:
        # Read uploaded image
        image = Image.open(file.file)
        # Predict disease
        disease, confidence = predict_disease(image)
        # Return prediction result
        return {
            "success": True,
            "predicted_disease": disease.replace("_", " "),
            "confidence": confidence,
            "message": "Prediction completed successfully"
        }
    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Prediction failed: {str(e)}"
        )
    finally:
        file.file.close()
