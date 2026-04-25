"""
NGO Partner API Router
- Connect existing NGO databases to the platform
- Simple partner ID authentication
- Bulk data ingestion with urgency scoring
"""

from fastapi import APIRouter, Header, HTTPException
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from dotenv import load_dotenv
from services.firestore_service import firestore_service
from services.gemini import gemini_service

load_dotenv()
router = APIRouter()

# Simple in-memory partner registry (Firestore-backed in production)
REGISTERED_PARTNERS = {
    "NGO-DEMO-001": {"name": "Demo NGO Partner", "active": True},
    "NGO-TEST-002": {"name": "Test Organization", "active": True},
}

def verify_partner(partner_id: str):
    """Verify NGO partner ID"""
    # Check hardcoded partners first
    if partner_id in REGISTERED_PARTNERS and REGISTERED_PARTNERS[partner_id]["active"]:
        return REGISTERED_PARTNERS[partner_id]
    # Check Firestore
    if firestore_service.db:
        try:
            doc = firestore_service.db.collection("ngo_partners").document(partner_id).get()
            if doc.exists and doc.to_dict().get("active", False):
                return doc.to_dict()
        except Exception:
            pass
    raise HTTPException(status_code=401, detail=f"Invalid or inactive partner ID: {partner_id}")


class NGONeed(BaseModel):
    title: str
    description: str
    need_type: str
    location: str
    people_affected: int
    source_reliability: float = 1.0   # NGO data = highest reliability
    contact_name: Optional[str] = None
    contact_phone: Optional[str] = None

class NGOBulkIngestion(BaseModel):
    needs: List[NGONeed]

class NGOPartnerRegistration(BaseModel):
    organization_name: str
    contact_email: str
    contact_phone: Optional[str] = None
    website: Optional[str] = None
    description: Optional[str] = None


@router.post("/ingest")
async def ingest_ngo_data(
    payload: NGOBulkIngestion,
    x_partner_id: str = Header(..., alias="X-Partner-ID")
):
    """
    Ingest needs data from an NGO partner.
    Each need goes through urgency scoring and is stored in Firestore.
    """
    partner = verify_partner(x_partner_id)
    results = []

    for need in payload.needs:
        need_data = need.dict()
        urgency = gemini_service.calculate_urgency_score(
            need_type=need.need_type,
            description=need.description,
            population_affected=need.people_affected,
            data_source="ngo_database",
            created_at=datetime.now(),
            location=need.location,
        )
        need_data["urgency_score"] = urgency
        need_data["data_source"] = "ngo_database"
        need_data["ngo_partner_id"] = x_partner_id
        need_data["ngo_partner_name"] = partner.get("name", "Unknown NGO")
        need_data["status"] = "open"

        need_id = firestore_service.add_need(need_data)
        results.append({"need_id": need_id, "urgency_score": urgency, "title": need.title})

    return {
        "partner": partner.get("name"),
        "ingested": len(results),
        "results": results,
        "ingested_at": datetime.now().isoformat(),
    }


@router.post("/register")
async def register_partner(registration: NGOPartnerRegistration):
    """Register a new NGO partner and receive a Partner ID"""
    import uuid
    partner_id = f"NGO-{uuid.uuid4().hex[:8].upper()}"
    partner_data = {
        "partner_id": partner_id,
        "name": registration.organization_name,
        "contact_email": registration.contact_email,
        "contact_phone": registration.contact_phone,
        "website": registration.website,
        "description": registration.description,
        "active": True,
        "registered_at": datetime.now().isoformat(),
    }
    if firestore_service.db:
        firestore_service.db.collection("ngo_partners").document(partner_id).set(partner_data)

    return {
        "partner_id": partner_id,
        "message": f"Partner registered successfully. Use Partner ID in X-Partner-ID header.",
        "organization": registration.organization_name,
    }


@router.get("/partners")
async def list_partners():
    """List all registered NGO partners"""
    partners = list(REGISTERED_PARTNERS.items())
    result = [{"partner_id": pid, **info} for pid, info in partners]
    if firestore_service.db:
        try:
            docs = firestore_service.db.collection("ngo_partners").stream()
            for doc in docs:
                result.append(doc.to_dict())
        except Exception:
            pass
    return result


@router.get("/schema")
async def get_ingestion_schema():
    """Return the expected ingestion schema for NGO partners"""
    return {
        "endpoint": "POST /api/ngo/ingest",
        "headers": {"X-Partner-ID": "your-partner-id"},
        "body": {
            "needs": [
                {
                    "title": "string",
                    "description": "string",
                    "need_type": "Medical | Food | Shelter | Education | Other",
                    "location": "string (city/area/address)",
                    "people_affected": "integer",
                    "source_reliability": "float 0-1 (optional, default 1.0)",
                    "contact_name": "string (optional)",
                    "contact_phone": "string (optional)",
                }
            ]
        }
    }
