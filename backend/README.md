# Backend Documentation

## API Endpoints

### Needs Management
- `GET /api/needs` - List all needs
- `GET /api/needs/{need_id}` - Get specific need
- `POST /api/needs` - Create a new need
- `PUT /api/needs/{need_id}` - Update a need
- `DELETE /api/needs/{need_id}` - Delete a need

### Volunteers Management
- `GET /api/volunteers` - List all volunteers
- `GET /api/volunteers/{volunteer_id}` - Get volunteer profile
- `POST /api/volunteers` - Register new volunteer
- `PUT /api/volunteers/{volunteer_id}` - Update volunteer profile
- `POST /api/volunteers/{volunteer_id}/xp` - Add XP points

### Matching Engine
- `GET /api/matching/match/{volunteer_id}` - Get matches for volunteer
- `GET /api/matching/matches` - Get all matches
- `POST /api/matching/match` - Create new match

### OCR Processing
- `POST /api/ocr/process` - Process single image
- `POST /api/ocr/process-multilingual` - Process multilingual survey

### Predictions
- `GET /api/predict/forecast` - Get needs forecast
- `GET /api/predict/trends` - Get trend analysis

## Authentication
All endpoints except `/` and `/health` require Firebase Authentication.

## Testing

```bash
# Start local development server
uvicorn main:app --reload

# Run tests (when added)
pytest

# Format code
black .

# Lint
pylint routers/ services/
```

## Environment Variables

See `.env.example` for complete list.

Key variables:
- `GCP_PROJECT_ID` - Your GCP project ID
- `GEMINI_API_KEY` - Gemini API key for AI features
- `FIREBASE_ADMIN_KEY` - Path to Firebase admin key JSON
- `CORS_ORIGINS` - Allowed CORS origins (comma-separated)
