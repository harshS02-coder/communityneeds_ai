import os
from dotenv import load_dotenv

load_dotenv()

# GCP Configuration
GCP_PROJECT_ID = os.getenv("GCP_PROJECT_ID")
GCP_CREDENTIALS_PATH = os.getenv("GCP_CREDENTIALS_PATH", "./gcp-key.json")
VERTEX_AI_LOCATION = os.getenv("VERTEX_AI_LOCATION", "us-central1")

# Gemini / Vertex AI
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

# Firebase
FIREBASE_ADMIN_KEY = os.getenv("FIREBASE_ADMIN_KEY", "./firebase-admin-key.json")

# FastAPI
ENVIRONMENT = os.getenv("FASTAPI_ENV", "development")

# Database
FIRESTORE_COLLECTION_NEEDS = "needs"
FIRESTORE_COLLECTION_VOLUNTEERS = "volunteers"
FIRESTORE_COLLECTION_MATCHES = "matches"
FIRESTORE_COLLECTION_IMPACT_LOGS = "impact_logs"

# Cloudinary
CLOUDINARY_CLOUD_NAME = os.getenv("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME")
CLOUDINARY_API_KEY = os.getenv("CLOUDINARY_API_KEY")
CLOUDINARY_API_SECRET = os.getenv("CLOUDINARY_API_SECRET")

# Urgency Scoring Constants
URGENCY_WEIGHTS = {
    "recency": 0.4,
    "population_affected": 0.3,
    "data_source_reliability": 0.2,
    "geographic_concentration": 0.1,
}

# Gamification
BADGE_THRESHOLDS = {
    "hero": 100,
    "legend": 250,
    "champion": 500,
}
