from fastapi import APIRouter
from dotenv import load_dotenv
from services.firestore_service import firestore_service
from services.gemini import gemini_service

load_dotenv()
router = APIRouter()

@router.get("/forecast")
async def predict_needs():
    """
    Predict upcoming needs using Gemini analysis of historical Firestore data.
    Accounts for seasonality, weather patterns, Indian calendar events.
    """
    historical = firestore_service.get_all_needs(limit=200)
    predictions = gemini_service.predict_needs(historical)
    return predictions

@router.get("/trends")
async def get_trends():
    """Get trend analysis for needs from Firestore data"""
    needs = firestore_service.get_all_needs(limit=200)

    # Aggregate by category
    category_counts = {}
    total_people = 0
    for need in needs:
        cat = need.get("need_type", "Other")
        category_counts[cat] = category_counts.get(cat, 0) + 1
        total_people += need.get("people_affected", 0)

    # Sort categories
    sorted_cats = sorted(category_counts.items(), key=lambda x: x[1], reverse=True)

    return {
        "trending_categories": [c[0] for c in sorted_cats[:3]],
        "category_breakdown": dict(sorted_cats),
        "total_needs": len(needs),
        "total_people_affected": total_people,
        "avg_urgency": sum(n.get("urgency_score", 0) for n in needs) / max(1, len(needs)),
        "open_needs": sum(1 for n in needs if n.get("status", "open") == "open"),
        "resolved_needs": sum(1 for n in needs if n.get("status") == "resolved"),
    }

@router.get("/surge-alert")
async def check_surge():
    """Check if any category is surging (>20% above average)"""
    needs = firestore_service.get_all_needs(limit=200)
    category_counts = {}
    for need in needs:
        cat = need.get("need_type", "Other")
        category_counts[cat] = category_counts.get(cat, 0) + 1

    total = max(1, sum(category_counts.values()))
    avg = total / max(1, len(category_counts))

    surges = []
    for cat, count in category_counts.items():
        if count > avg * 1.2:
            surges.append({
                "category": cat,
                "count": count,
                "surge_factor": round(count / avg, 2),
                "alert": f"⚠️ {cat} needs are surging — {count} reports vs avg {int(avg)}"
            })

    return {"surges": surges, "has_surge": len(surges) > 0}
