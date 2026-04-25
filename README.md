# Community Needs Dashboard

AI-powered platform for matching volunteer skills with community needs during crises and emergencies.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Python 3.11+
- GCP account with APIs enabled:
  - Cloud Vision API
  - Vertex AI API
  - Cloud Run API
  - Maps JavaScript API

### Setup

1. **Clone & Install**
   ```bash
   # Frontend
   cd frontend
   npm install
   
   # Backend
   cd ../backend
   pip install -r requirements.txt
   ```

2. **Configure Environment**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your GCP and Firebase credentials
   ```

3. **Start Development**
   ```bash
   # Terminal 1: Frontend (port 3000)
   cd frontend
   npm run dev
   
   # Terminal 2: Backend (port 8000)
   cd backend
   uvicorn main:app --reload
   ```

## 📁 Project Structure

```
frontend/
  ├── app/
  │   ├── layout.tsx (root layout)
  │   ├── page.tsx (home)
  │   ├── dashboard/page.tsx
  │   ├── needs/page.tsx
  │   ├── volunteers/page.tsx
  │   ├── intake/page.tsx
  │   └── impact/page.tsx
  ├── components/ (reusable UI components)
  ├── lib/ (utilities, Firebase, API)
  └── public/

backend/
  ├── main.py (FastAPI entry point)
  ├── routers/ (API endpoints)
  │   ├── needs.py
  │   ├── volunteers.py
  │   ├── matching.py
  │   ├── ocr.py
  │   └── predict.py
  ├── services/ (business logic)
  │   ├── gemini.py
  │   └── vision_ai.py
  ├── config.py
  └── requirements.txt
```

## 🎯 Features Roadmap

- **Day 1 AM**: Project setup ✓
- **Day 1 Midday**: AI matching engine (Gemini)
- **Day 1 PM**: OCR intake (Vision AI)
- **Day 1 Evening**: Core dashboard
- **Day 2 AM**: Dashboard + brownie features
- **Day 2 PM**: Reports + deployment

## 📝 API Endpoints

See backend/README.md for detailed API documentation.

## 🚢 Deployment

```bash
# Deploy to Cloud Run
cd backend
gcloud run deploy community-needs \
  --source . \
  --region us-central1 \
  --allow-unauthenticated
```

## 📄 License

MIT
