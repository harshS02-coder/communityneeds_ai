from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import os
from dotenv import load_dotenv

load_dotenv()

# Import routers
from routers import needs, volunteers, matching, ocr, predict, sos, reports, ngo

app = FastAPI(
    title="Community Needs API",
    description="AI-powered volunteer matching platform — Solution Challenge 2026",
    version="1.0.0"
)

# CORS Configuration
ALLOWED_ORIGINS = os.getenv("CORS_ORIGINS", "http://localhost:3000,http://localhost:3001").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Core routes
app.include_router(needs.router,      prefix="/api/needs",      tags=["needs"])
app.include_router(volunteers.router, prefix="/api/volunteers", tags=["volunteers"])
app.include_router(matching.router,   prefix="/api/matching",   tags=["matching"])
app.include_router(ocr.router,        prefix="/api/ocr",        tags=["ocr"])

# Differentiator routes
app.include_router(predict.router,    prefix="/api/predict",    tags=["predictive-intelligence"])
app.include_router(sos.router,        prefix="/api/sos",        tags=["sos-disaster-mode"])
app.include_router(reports.router,    prefix="/api/reports",    tags=["donor-impact-reports"])
app.include_router(ngo.router,        prefix="/api/ngo",        tags=["ngo-partner-api"])

@app.get("/")
def read_root():
    return {
        "message": "Community Needs API",
        "version": "1.0.0",
        "docs": "/docs",
        "features": [
            "AI Urgency Scoring",
            "Predictive Intelligence",
            "Volunteer Matching",
            "Gamification",
            "SOS Disaster Mode",
            "Donor Impact Reports",
            "NGO Partner API",
            "Omnichannel OCR Intake",
        ]
    }

@app.get("/health")
def health_check():
    return {"status": "ok", "timestamp": __import__("datetime").datetime.now().isoformat()}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
