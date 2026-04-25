from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from dotenv import load_dotenv
from services.firestore_service import firestore_service
from services.gemini import gemini_service

load_dotenv()
router = APIRouter()

class Need(BaseModel):
    title: str
    description: str
    need_type: str
    location: str
    people_affected: int
    data_source: str = "digital_form"
    status: str = "open"
    urgency_score: Optional[int] = None

class NeedResponse(BaseModel):
    id: str
    title: str
    description: str
    need_type: str
    location: str
    people_affected: int
    data_source: str
    status: str
    urgency_score: int
    created_at: Optional[str] = None

@router.get("/")
async def list_needs(limit: int = 50):
    """List all needs sorted by urgency from Firestore"""
    needs = firestore_service.get_all_needs(limit=limit)
    return needs

@router.get("/urgent")
async def get_urgent_needs(threshold: int = 70):
    """Get needs with urgency score above threshold"""
    needs = firestore_service.get_urgent_needs(urgency_threshold=threshold)
    return needs

@router.get("/{need_id}")
async def get_need(need_id: str):
    """Get a specific need"""
    need = firestore_service.get_need(need_id)
    if not need:
        raise HTTPException(status_code=404, detail="Need not found")
    return need

@router.post("/")
async def create_need(need: Need):
    """Create a new need with AI urgency scoring"""
    need_data = need.dict()

    # Calculate urgency score via Gemini
    urgency = gemini_service.calculate_urgency_score(
        need_type=need.need_type,
        description=need.description,
        population_affected=need.people_affected,
        data_source=need.data_source,
        created_at=datetime.now(),
        location=need.location,
    )
    need_data["urgency_score"] = urgency

    need_id = firestore_service.add_need(need_data)
    return {**need_data, "id": need_id}

@router.put("/{need_id}")
async def update_need(need_id: str, need: Need):
    """Update an existing need"""
    need_data = need.dict()
    success = firestore_service.update_need(need_id, need_data)
    if not success:
        raise HTTPException(status_code=404, detail="Need not found or update failed")
    return {**need_data, "id": need_id}

@router.delete("/{need_id}")
async def delete_need(need_id: str):
    """Delete a need"""
    if firestore_service.db:
        firestore_service.db.collection("needs").document(need_id).delete()
    return {"message": "Need deleted successfully"}

@router.patch("/{need_id}/status")
async def update_need_status(need_id: str, new_status: str):
    """Update need status (open/in_progress/resolved)"""
    success = firestore_service.update_need(need_id, {"status": new_status})
    return {"id": need_id, "status": new_status, "updated": success}
