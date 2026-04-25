# Firestore + Cloudinary Integration Summary

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│  FRONTEND (Next.js 14)                                  │
│  ┌─────────────────┐                                    │
│  │  Survey Intake  │                                    │
│  │   /intake page  │                                    │
│  └────────┬────────┘                                    │
│           │                                              │
│    ┌──────┴──────────────────┐                          │
│    │                         │                          │
│    ▼                         ▼                          │
│ [Cloudinary]          [Firestore via API]            │
│  Image Upload          Text Data Storage             │
│                                                       │
└─────────────────────────────────────────────────────────┘
         │                            │
         │                            │
         ▼                            ▼
    ┌─────────────┐          ┌──────────────────┐
    │ Cloudinary  │          │   Firestore      │
    │   Cloud     │          │   (Google)       │
    │             │          │                  │
    │ • Images    │          │ • Needs (text)   │
    │ • Surveys   │          │ • Volunteers     │
    │ • Optimized │          │ • Matches        │
    │             │          │ • Impact logs    │
    └─────────────┘          └──────────────────┘
         │                            │
         │                            │
         └────────────┬───────────────┘
                      │
                      ▼
         ┌───────────────────────┐
         │ Backend (FastAPI)     │
         │                       │
         │ • OCR Processing      │
         │ • Urgency Scoring     │
         │ • AI Matching         │
         │ • Analytics           │
         └───────────────────────┘
```

---

## Data Flow

### Example: Survey Photo Submission

```
1. User uploads survey photo in /intake
   ↓
2. Frontend calls uploadSurveyImage()
   ↓ (direct to Cloudinary)
3. Photo stored in Cloudinary cloud
   └─→ Returns: image_url + public_id
   ↓
4. Backend OCR endpoint processes image
   ├─ Reads from Cloudinary URL
   ├─ Extracts text via Google Vision
   └─ Returns: extracted_data
   ↓
5. Frontend sends to Firestore
   ├─ Stores text data (need description, location, etc.)
   ├─ Stores image URL + public_id for reference
   └─ Returns: Firestore doc ID
   ↓
6. Dashboard queries Firestore (real-time)
   ├─ Fetches all needs (text)
   ├─ Displays image thumbnails from Cloudinary URLs
   └─ Shows extracted information
```

---

## What Gets Stored Where

### Cloudinary (Images)
```
surveys/
├── survey_001.jpg (1.2 MB)
├── survey_002.png (890 KB)
├── emergency_case_001.jpg (2.1 MB)
└── ...

Free tier: 25 credits/month = Plenty for a hackathon
```

### Firestore (Text Data)
```
needs/
├── need_001
│   ├── title: "Medical Supplies Needed"
│   ├── description: "..."
│   ├── location: "Downtown District"
│   ├── urgency_score: 95
│   ├── cloudinary_public_id: "surveys/survey_001"
│   └── image_url: "https://res.cloudinary.com/..."
├── need_002
│   └── ...
└── ...

volunteers/
├── vol_001
│   ├── name: "Alice"
│   ├── skills: ["Medical", "Logistics"]
│   ├── xp_points: 240
│   └── ...
└── ...

matches/ impact_logs/ (more text data)
```

---

## Firestore-Specific Features

✅ **Real-time Listeners**
```typescript
// Dashboard auto-updates when new needs added
db.collection('needs')
  .orderBy('urgency_score', 'desc')
  .onSnapshot(snapshot => {
    // Update UI whenever Firestore changes
  });
```

✅ **Search & Filtering**
```typescript
// Find urgent needs
db.collection('needs')
  .where('urgency_score', '>=', 80)
  .get()
```

✅ **Transactions**
```typescript
// Atomic: assign volunteer + update need status
transaction.update(needRef, { status: 'assigned' });
transaction.update(volunteerRef, { xp_points: xp + 50 });
```

---

## Cloudinary-Specific Features

✅ **Direct Frontend Upload** (no server needed)
```typescript
// Upload preset handles authentication
const result = await fetch(
  `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
  { method: 'POST', body: formData }
);
```

✅ **Automatic Image Optimization**
```
Original: survey.jpg (2.5 MB)
     ↓
Auto-optimized: 640 KB (WebP format)
     ↓
URL: https://res.cloudinary.com/...?w=800&q=auto&f=auto
```

✅ **Image Management**
```typescript
// Easy deletion if needed
cloudinary_service.delete_image(public_id);
```

---

## API Endpoints Using Both Services

### POST /api/ocr/process
```
Input: Image file (from user)
Process:
  1. Upload to Cloudinary (lib/cloudinary.ts)
  2. Extract text (Google Vision)
  3. Parse structured data
  4. Store in Firestore (firestore_service.py)
Output: { text, extracted_data, image_url, firestore_id }
```

### GET /api/needs
```
Query: Firestore collection
Filter: urgency_score DESC
Join: Include cloudinary image URLs from text data
Output: List of needs with images + text
```

### POST /api/matching/match
```
Input: volunteer_id
Process:
  1. Query Firestore for volunteer skills
  2. Query Firestore for open needs
  3. AI matching logic (Gemini)
  4. Return matches with Firestore + Cloudinary data
Output: Ranked matches
```

---

## Cost Breakdown

| Service | Free Tier | Your Usage | Cost |
|---------|-----------|-----------|------|
| Cloudinary | 25 credits/month | ~5 surveys | $0 |
| Firestore | 1GB data + 50k reads/day | ~100 docs | $0 |
| Google Vision | 1000 requests/month | ~20 OCR calls | $0 |
| Gemini 1.5 Flash | 15 RPM | AI matching | $0 |

**Total: $0 ✓**

---

## Files Changed

**Frontend:**
- `/lib/cloudinary.ts` - Upload utilities
- `/app/intake/page.tsx` - OCR upload + form

**Backend:**
- `/services/cloudinary.py` - Cloudinary API
- `/services/firestore_service.py` - Firestore ORM
- `/routers/ocr.py` - OCR endpoint (Cloudinary + Firestore)
- `/requirements.txt` - Added cloudinary + firebase-admin

**Configuration:**
- `.env.example` - Cloudinary credentials
- `firestore-schema.txt` - Database design
- `CLOUDINARY_SETUP.md` - Setup instructions

---

## Next Steps

1. ✅ Create Cloudinary account (2 min)
2. ✅ Set up upload preset (1 min)
3. ✅ Add credentials to .env.local (1 min)
4. ✅ Create Firebase project (2 min)
5. ✅ Install packages: `npm install && pip install -r requirements.txt`
6. ✅ Test: `npm run dev` + `/intake` page

**Status: Ready for Step 2 (Gemini AI Integration)**
