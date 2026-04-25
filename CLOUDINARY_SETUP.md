# Cloudinary Setup Guide

## Why Cloudinary?

✅ **No billing required** - Free tier provides generous limits  
✅ **Image optimization** - Auto compression & formatting  
✅ **OCR capabilities** - Extract text from images  
✅ **Easy integration** - Simple API for Next.js  

## Free Tier Limits

- **Storage**: 25 free credits/month
- **Transformations**: Unlimited
- **Bandwidth**: Generous allowance
- **Upload**: 10GB storage + 1GB/month bandwidth

Perfect for a 2-day hackathon!

---

## Step-by-Step Setup

### 1. Create Cloudinary Account

1. Go to https://cloudinary.com/users/register
2. Sign up (free tier selected by default)
3. Verify email
4. You'll land on the **Dashboard**

### 2. Get Your Credentials

From the Dashboard, copy these three values:

```
Cloud Name: _______________  (visible at top of dashboard)
API Key: __________________
API Secret: _______________  (click "Reveal" or Settings → API Keys)
```

### 3. Update .env.local

```bash
# Add to frontend/.env.local & backend/.env.local
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### 4. Create Upload Preset (for unsigned uploads)

Go to Cloudinary Dashboard:
1. Settings → Upload
2. Scroll to "Upload presets"
3. Click "Add upload preset"
4. Name: `community_needs`
5. Unsigned: **ON** (allows frontend uploads without backend auth)
6. Save

Result: Your frontend can now upload directly to Cloudinary!

---

## How It Works in This App

### Flow: Survey Photo → Cloudinary → OCR → Firestore

```
1. User uploads photo in /intake
    ↓
2. Frontend calls Cloudinary API directly (no backend needed)
    ↓
3. Image stored in Cloudinary cloud
    ↓
4. Backend receives image URL + extracts text via OCR
    ↓
5. Text data stored in Firestore
    ↓
6. Dashboard displays: Cloudinary image link + Firestore text data
```

---

## API Usage Examples

### Frontend Upload (Next.js)

```typescript
// Already implemented in lib/cloudinary.ts
import { uploadSurveyImage } from '@/lib/cloudinary';

const result = await uploadSurveyImage(file);
// Returns: { url: 'https://res.cloudinary.com/...', publicId: '...' }
```

### Backend Upload (FastAPI)

```python
# Already implemented in services/cloudinary.py
from services.cloudinary import cloudinary_service

result = cloudinary_service.upload_from_bytes(
    file_bytes,
    'survey_form.jpg',
    folder='surveys'
)
# Returns: { success: True, url: '...', public_id: '...' }
```

---

## Image Transformations (Bonus)

Cloudinary can auto-optimize images:

```typescript
// Get optimized URL
const optimized = `${imageUrl}?w=800&h=600&c=fill&q=auto&f=auto`;

// Examples:
// ?w=400 - resize to 400px width
// ?q=auto - auto quality
// ?f=auto - auto format (AVIF, WebP, etc.)
// ?c=fill - crop to fit
```

---

## Troubleshooting

**"Upload failed: Invalid JSON response"**
- Check CLOUD_NAME is correct
- Verify upload preset name is `community_needs`

**"403 Forbidden error"**
- Ensure upload preset is set to "Unsigned"
- Check CORS in Cloudinary dashboard

**"File too large"**
- Max file size: Check in Upload settings
- For survey photos, typically 10MB+ is fine

---

## Storage Breakdown

| Component | Storage | Billing |
|-----------|---------|---------|
| Survey Photos | Cloudinary | ✅ FREE (25 credits/month) |
| Need Text | Firestore | ✅ FREE (first 1GB) |
| Volunteer Data | Firestore | ✅ FREE (first 1GB) |
| Matches/Logs | Firestore | ✅ FREE (first 1GB) |

**Total for hackathon**: $0.00 ✓

---

## Next Steps

1. ✅ Create Cloudinary account
2. ✅ Copy credentials to .env.local
3. ✅ Create upload preset
4. Run: `cd frontend && npm install && npm run dev`
5. Visit `/intake` and test photo upload!

---

## Useful Links

- **Cloudinary Dashboard**: https://cloudinary.com/console
- **Upload Presets**: https://cloudinary.com/console/settings/upload
- **API Docs**: https://cloudinary.com/documentation/image_upload_api_reference
- **React Component**: https://cloudinary.com/documentation/next_js_integration
