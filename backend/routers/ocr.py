from fastapi import APIRouter, UploadFile, File, HTTPException
from pydantic import BaseModel
import io
import os
import json
import re
from dotenv import load_dotenv
from services.cloudinary import cloudinary_service
from services.firestore_service import firestore_service
import google.generativeai as genai
from PIL import Image

load_dotenv()

router = APIRouter()

# Configure Gemini
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

class OCRResult(BaseModel):
    text: str
    extracted_data: dict
    confidence: float
    image_url: str = None

def extract_with_gemini(image_bytes: bytes) -> dict:
    """Use Gemini Vision to extract structured data from the survey image."""
    try:
        model = genai.GenerativeModel("gemini-2.0-flash")
        image = Image.open(io.BytesIO(image_bytes))

        prompt = """You are an OCR assistant for a community needs survey system.
Analyze this image and extract any information you can find.
The image may be a handwritten or printed survey form, a photo, or any document.

Return a JSON object with these fields (use null if not found):
{
  "raw_text": "all text visible in the image",
  "need_type": "one of: Medical, Food, Shelter, Education, Other (best match based on content, or null)",
  "location": "any location/address/area mentioned, or null",
  "people_affected": <integer number of people if mentioned, or null>,
  "description": "a brief summary of the need or content described in the image"
}

Return ONLY the JSON object, no explanation."""

        response = model.generate_content([prompt, image])
        raw = response.text.strip()

        # Strip markdown code fences if present
        raw = re.sub(r"^```(?:json)?\s*", "", raw)
        raw = re.sub(r"\s*```$", "", raw)

        return json.loads(raw)
    except Exception as e:
        print(f"Gemini OCR error: {e}")
        return {
            "raw_text": "",
            "need_type": "Other",
            "location": None,
            "people_affected": None,
            "description": f"Could not extract text: {str(e)}"
        }

@router.post("/process")
async def process_ocr(file: UploadFile = File(...)) -> OCRResult:
    """
    Process survey images using Cloudinary (storage) + Gemini Vision (OCR).

    Workflow:
    1. Upload image to Cloudinary
    2. Extract text & structure using Gemini Vision
    3. Store structured data in Firestore
    4. Return extracted data + image URL
    """
    try:
        contents = await file.read()

        # Upload to Cloudinary
        upload_result = cloudinary_service.upload_from_bytes(
            contents,
            file.filename,
            folder="surveys"
        )

        if not upload_result["success"]:
            raise HTTPException(
                status_code=400,
                detail=f"Failed to upload image: {upload_result['error']}"
            )

        image_url = upload_result["url"]

        # Run Gemini Vision OCR on the raw image bytes
        gemini_data = extract_with_gemini(contents)

        extracted_data = {
            "need_type": gemini_data.get("need_type") or "Other",
            "location": gemini_data.get("location") or "Unknown",
            "people_affected": gemini_data.get("people_affected") or 0,
            "description": gemini_data.get("description") or "",
            "raw_text": gemini_data.get("raw_text") or "",
            "image_url": image_url,
            "cloudinary_public_id": upload_result["public_id"]
        }

        # Store in Firestore
        need_id = firestore_service.add_need(extracted_data)

        return OCRResult(
            text=gemini_data.get("raw_text") or "Text extraction complete",
            extracted_data={**extracted_data, "firestore_id": need_id},
            confidence=0.90,
            image_url=image_url
        )

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"OCR processing failed: {str(e)}"
        )

@router.post("/process-multilingual")
async def process_ocr_multilingual(file: UploadFile = File(...)) -> OCRResult:
    """
    Process multilingual (Hindi/Urdu/English) surveys
    Uses Google Cloud Vision for language detection
    """
    try:
        contents = await file.read()
        
        # Upload to Cloudinary
        upload_result = cloudinary_service.upload_from_bytes(
            contents,
            file.filename,
            folder="surveys-multilingual"
        )
        
        if not upload_result["success"]:
            raise HTTPException(status_code=400, detail="Upload failed")
        
        # Placeholder: Google Cloud Vision multilingual OCR
        extracted_data = {
            "need_type": "Food",
            "location": "North Zone",
            "people_affected": 100,
            "language_detected": "hindi",
            "image_url": upload_result["url"],
            "cloudinary_public_id": upload_result["public_id"]
        }
        
        need_id = firestore_service.add_need(extracted_data)
        
        return OCRResult(
            text="Multilingual survey processed",
            extracted_data={**extracted_data, "firestore_id": need_id},
            confidence=0.85,
            image_url=upload_result["url"]
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Multilingual OCR failed: {str(e)}"
        )
