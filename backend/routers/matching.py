from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from dotenv import load_dotenv
from services.firestore_service import firestore_service
from services.gemini import gemini_service

load_dotenv()
router = APIRouter()

@router.get("/match/{volunteer_id}")
async def get_volunteer_matches(volunteer_id: str, limit: int = 5):
    """AI-powered volunteer-to-need matching using Gemini"""
    vol = firestore_service.get_volunteer(volunteer_id)
    if not vol:
        raise HTTPException(status_code=404, detail="Volunteer not found")

    needs = firestore_service.get_all_needs(limit=30)
    open_needs = [n for n in needs if n.get("status", "open") == "open"]

    matches = gemini_service.match_volunteer_to_needs(
        volunteer_skills=vol.get("skills", []),
        volunteer_location=vol.get("location", ""),
        volunteer_id=volunteer_id,
        needs=open_needs,
    )

    # Enrich matches with need details
    need_map = {n.get("id"): n for n in open_needs}
    enriched = []
    for m in matches[:limit]:
        need_detail = need_map.get(m.get("need_id"), {})
        enriched.append({
            **m,
            "need_title": need_detail.get("title", need_detail.get("need_type", "Unknown")),
            "need_location": need_detail.get("location", ""),
            "urgency_score": need_detail.get("urgency_score", 0),
            "people_affected": need_detail.get("people_affected", 0),
        })
    return enriched

@router.post("/assign")
async def assign_volunteer_to_need(volunteer_id: str, need_id: str):
    """Assign a volunteer to a need and record the match"""
    match_data = {
        "volunteer_id": volunteer_id,
        "need_id": need_id,
        "match_score": 1.0,
        "assigned_manually": True,
    }
    match_id = firestore_service.add_match(match_data)
    firestore_service.update_need(need_id, {"status": "in_progress", "assigned_volunteer": volunteer_id})
    return {"match_id": match_id, "volunteer_id": volunteer_id, "need_id": need_id, "status": "assigned"}

@router.post("/complete")
async def complete_task(volunteer_id: str, need_id: str, hours_spent: float = 1.0):
    """Mark a task as completed and award XP to volunteer"""
    # Update need status
    firestore_service.update_need(need_id, {"status": "resolved"})

    # Log impact
    need = firestore_service.get_need(need_id)
    firestore_service.add_impact_log({
        "volunteer_id": volunteer_id,
        "need_id": need_id,
        "hours_spent": hours_spent,
        "people_affected": need.get("people_affected", 0) if need else 0,
        "status": "completed",
    })

    # Award XP (10 base + 5 per hour)
    xp_earned = int(10 + (hours_spent * 5))
    vol = firestore_service.get_volunteer(volunteer_id)
    if vol:
        new_xp = vol.get("xp_points", 0) + xp_earned
        badges = vol.get("badges", [])
        badge_map = {10: "Helper 🌱", 100: "Hero ⭐", 250: "Legend 🏆", 500: "Champion 🎖️"}
        for threshold, badge in badge_map.items():
            if new_xp >= threshold and badge not in badges:
                badges.append(badge)
        firestore_service.update_volunteer(volunteer_id, {"xp_points": new_xp, "badges": badges})

    return {"status": "completed", "xp_earned": xp_earned, "need_id": need_id}
