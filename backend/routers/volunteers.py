from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from dotenv import load_dotenv
from services.firestore_service import firestore_service
from services.gemini import gemini_service

load_dotenv()
router = APIRouter()

class Volunteer(BaseModel):
    name: str
    email: str
    phone: Optional[str] = None
    skills: List[str]
    location: str
    availability: str = "weekends"
    xp_points: int = 0
    badges: List[str] = []

@router.get("/")
async def list_volunteers(limit: int = 100):
    """List all volunteers sorted by XP"""
    volunteers = firestore_service.get_all_volunteers(limit=limit)
    return volunteers

@router.get("/leaderboard")
async def get_leaderboard(limit: int = 20):
    """Get top volunteers by XP for the leaderboard"""
    volunteers = firestore_service.get_all_volunteers(limit=limit)
    ranked = []
    for i, v in enumerate(volunteers):
        ranked.append({
            **v,
            "rank": i + 1,
            "badge_count": len(v.get("badges", [])),
        })
    return ranked

@router.get("/{volunteer_id}")
async def get_volunteer(volunteer_id: str):
    """Get a specific volunteer"""
    vol = firestore_service.get_volunteer(volunteer_id)
    if not vol:
        raise HTTPException(status_code=404, detail="Volunteer not found")
    return vol

@router.post("/")
async def create_volunteer(volunteer: Volunteer):
    """Register a new volunteer"""
    vol_data = volunteer.dict()
    vol_id = firestore_service.add_volunteer(vol_data)
    return {**vol_data, "id": vol_id}

@router.put("/{volunteer_id}")
async def update_volunteer(volunteer_id: str, volunteer: Volunteer):
    """Update volunteer profile"""
    vol_data = volunteer.dict()
    success = firestore_service.update_volunteer(volunteer_id, vol_data)
    if not success:
        raise HTTPException(status_code=404, detail="Volunteer not found or update failed")
    return {**vol_data, "id": volunteer_id}

@router.post("/{volunteer_id}/xp")
async def add_xp(volunteer_id: str, points: int):
    """Award XP points and check badge thresholds"""
    vol = firestore_service.get_volunteer(volunteer_id)
    if not vol:
        raise HTTPException(status_code=404, detail="Volunteer not found")

    new_xp = vol.get("xp_points", 0) + points
    badges = vol.get("badges", [])

    # Badge thresholds
    badge_map = {10: "Helper 🌱", 100: "Hero ⭐", 250: "Legend 🏆", 500: "Champion 🎖️"}
    for threshold, badge in badge_map.items():
        if new_xp >= threshold and badge not in badges:
            badges.append(badge)

    firestore_service.update_volunteer(volunteer_id, {"xp_points": new_xp, "badges": badges})
    return {"volunteer_id": volunteer_id, "xp_points": new_xp, "badges": badges}

@router.get("/{volunteer_id}/matches")
async def get_volunteer_matches(volunteer_id: str):
    """Get AI-matched needs for a volunteer"""
    vol = firestore_service.get_volunteer(volunteer_id)
    if not vol:
        raise HTTPException(status_code=404, detail="Volunteer not found")

    needs = firestore_service.get_all_needs(limit=30)
    matches = gemini_service.match_volunteer_to_needs(
        volunteer_skills=vol.get("skills", []),
        volunteer_location=vol.get("location", ""),
        volunteer_id=volunteer_id,
        needs=needs,
    )
    return matches
