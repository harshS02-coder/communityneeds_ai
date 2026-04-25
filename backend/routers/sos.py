"""
SOS / Disaster Mode Router
- One-tap mass mobilization for floods, outbreaks, emergencies
- Sends email notifications to all available volunteers
- Geo-targeted task assignments
"""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from dotenv import load_dotenv
from services.firestore_service import firestore_service

load_dotenv()
router = APIRouter()

SMTP_EMAIL = os.getenv("SMTP_EMAIL", "")
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD", "")
SMTP_HOST = os.getenv("SMTP_HOST", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))

class SOSEvent(BaseModel):
    disaster_type: str          # flood, earthquake, outbreak, fire, other
    location: str
    description: str
    severity: str = "high"     # low, medium, high, critical
    reported_by: str = "anonymous"
    people_affected: int = 0

def send_sos_email(volunteers: List[dict], sos_event: dict) -> int:
    """Send SOS email notifications to all volunteers. Returns count sent."""
    if not SMTP_EMAIL or not SMTP_PASSWORD:
        print("⚠️ SMTP credentials not configured — skipping email notifications")
        return 0

    sent_count = 0
    try:
        server = smtplib.SMTP(SMTP_HOST, SMTP_PORT)
        server.starttls()
        server.login(SMTP_EMAIL, SMTP_PASSWORD)

        for vol in volunteers:
            email = vol.get("email", "")
            if not email:
                continue
            try:
                msg = MIMEMultipart("alternative")
                msg["Subject"] = f"🆘 SOS ALERT: {sos_event['disaster_type'].upper()} — {sos_event['location']}"
                msg["From"] = SMTP_EMAIL
                msg["To"] = email

                html = f"""
<html><body style="font-family:Arial,sans-serif;max-width:600px;margin:auto;">
  <div style="background:#dc2626;color:white;padding:20px;border-radius:8px 8px 0 0;">
    <h1 style="margin:0;">🆘 EMERGENCY SOS ALERT</h1>
    <p style="margin:5px 0 0;">Community Needs Platform</p>
  </div>
  <div style="background:#fef2f2;padding:20px;border:2px solid #dc2626;border-top:none;border-radius:0 0 8px 8px;">
    <h2 style="color:#dc2626;">Disaster: {sos_event['disaster_type'].upper()}</h2>
    <table style="width:100%;border-collapse:collapse;">
      <tr><td style="padding:8px;font-weight:bold;">📍 Location</td><td style="padding:8px;">{sos_event['location']}</td></tr>
      <tr style="background:#fee2e2;"><td style="padding:8px;font-weight:bold;">⚠️ Severity</td><td style="padding:8px;">{sos_event['severity'].upper()}</td></tr>
      <tr><td style="padding:8px;font-weight:bold;">👥 People Affected</td><td style="padding:8px;">{sos_event.get('people_affected', 'Unknown')}</td></tr>
      <tr style="background:#fee2e2;"><td style="padding:8px;font-weight:bold;">📝 Description</td><td style="padding:8px;">{sos_event['description']}</td></tr>
    </table>
    <div style="margin-top:20px;padding:15px;background:#dc2626;border-radius:8px;text-align:center;">
      <p style="color:white;font-size:18px;font-weight:bold;margin:0;">Dear {vol.get('name','Volunteer')},</p>
      <p style="color:white;margin:10px 0;">Your community needs you RIGHT NOW.</p>
      <p style="color:white;margin:0;">Please report to the designated area immediately.</p>
    </div>
    <p style="color:#666;font-size:12px;margin-top:15px;">
      This is an automated alert from Community Needs Platform. 
      SOS ID: {sos_event.get('id', 'N/A')} | Activated at: {sos_event.get('activated_at', 'N/A')}
    </p>
  </div>
</body></html>"""

                msg.attach(MIMEText(html, "html"))
                server.sendmail(SMTP_EMAIL, email, msg.as_string())
                sent_count += 1
            except Exception as e:
                print(f"Failed to send to {email}: {e}")

        server.quit()
    except Exception as e:
        print(f"SMTP connection error: {e}")

    return sent_count


@router.post("/activate")
async def activate_sos(event: SOSEvent):
    """
    🆘 Activate SOS/Disaster mode:
    1. Creates urgency-100 need in Firestore
    2. Sends email notifications to ALL volunteers
    3. Returns SOS event ID + notification count
    """
    sos_id = f"sos-{datetime.now().strftime('%Y%m%d%H%M%S')}"
    activated_at = datetime.now().isoformat()

    sos_data = {
        "id": sos_id,
        "disaster_type": event.disaster_type,
        "location": event.location,
        "description": event.description,
        "severity": event.severity,
        "people_affected": event.people_affected,
        "reported_by": event.reported_by,
        "status": "active",
        "urgency_score": 100,
        "need_type": "Emergency",
        "activated_at": activated_at,
        "title": f"🆘 SOS: {event.disaster_type.upper()} at {event.location}",
    }

    # Store in Firestore
    need_id = firestore_service.add_need(sos_data)
    sos_data["firestore_id"] = need_id

    # Store in SOS collection
    if firestore_service.db:
        firestore_service.db.collection("sos_events").document(sos_id).set(sos_data)

    # Get all volunteers and send notifications
    volunteers = firestore_service.get_all_volunteers(limit=500)
    sent_count = send_sos_email(volunteers, sos_data)

    return {
        "sos_id": sos_id,
        "status": "activated",
        "message": f"SOS activated for {event.disaster_type} at {event.location}",
        "volunteers_notified": sent_count,
        "total_volunteers": len(volunteers),
        "need_id": need_id,
        "activated_at": activated_at,
    }


@router.get("/active")
async def get_active_sos():
    """Get all currently active SOS events"""
    if not firestore_service.db:
        return []
    try:
        docs = firestore_service.db.collection("sos_events")\
            .where("status", "==", "active")\
            .stream()
        return [doc.to_dict() for doc in docs]
    except Exception as e:
        return []


@router.post("/deactivate/{sos_id}")
async def deactivate_sos(sos_id: str):
    """Mark an SOS event as resolved"""
    if firestore_service.db:
        firestore_service.db.collection("sos_events").document(sos_id).update({
            "status": "resolved",
            "resolved_at": datetime.now().isoformat()
        })
    return {"sos_id": sos_id, "status": "resolved"}
