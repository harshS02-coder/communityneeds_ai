"""
Donor Impact Reports Router
- Auto-generate shareable impact reports
- AI-written narrative via Gemini
- PDF export
"""

from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from dotenv import load_dotenv
from services.firestore_service import firestore_service
from services.gemini import gemini_service
import io
import os
from datetime import datetime

load_dotenv()
router = APIRouter()


def build_stats(needs, volunteers, impact_logs):
    total_people = sum(n.get("people_affected", 0) for n in needs)
    completed = sum(1 for n in needs if n.get("status") == "resolved")
    hours = sum(log.get("hours_spent", 0) for log in impact_logs)
    cat_counts = {}
    for n in needs:
        cat = n.get("need_type", "Other")
        cat_counts[cat] = cat_counts.get(cat, 0) + 1
    top_cats = [k for k, _ in sorted(cat_counts.items(), key=lambda x: x[1], reverse=True)][:3]
    return {
        "people_helped": total_people,
        "tasks_completed": completed,
        "volunteer_hours": round(hours, 1),
        "active_volunteers": len(volunteers),
        "top_categories": top_cats,
        "needs_resolved_month": completed,
        "total_needs": len(needs),
        "category_breakdown": cat_counts,
    }


@router.get("/impact")
async def get_impact_stats():
    """Get aggregated impact statistics"""
    needs = firestore_service.get_all_needs(limit=500)
    volunteers = firestore_service.get_all_volunteers(limit=500)
    logs = []
    if firestore_service.db:
        try:
            log_docs = firestore_service.db.collection("impact_logs").stream()
            logs = [doc.to_dict() for doc in log_docs]
        except Exception:
            pass
    return build_stats(needs, volunteers, logs)


@router.get("/generate")
async def generate_report():
    """Generate AI-written impact narrative via Gemini"""
    needs = firestore_service.get_all_needs(limit=500)
    volunteers = firestore_service.get_all_volunteers(limit=500)
    logs = []
    if firestore_service.db:
        try:
            log_docs = firestore_service.db.collection("impact_logs").stream()
            logs = [doc.to_dict() for doc in log_docs]
        except Exception:
            pass
    stats = build_stats(needs, volunteers, logs)
    narrative = gemini_service.generate_impact_narrative(stats)
    return {"narrative": narrative, "stats": stats, "generated_at": datetime.now().isoformat()}


@router.get("/download-pdf")
async def download_pdf_report():
    """Generate and download a PDF impact report"""
    needs = firestore_service.get_all_needs(limit=500)
    volunteers = firestore_service.get_all_volunteers(limit=500)
    logs = []
    if firestore_service.db:
        try:
            log_docs = firestore_service.db.collection("impact_logs").stream()
            logs = [doc.to_dict() for doc in log_docs]
        except Exception:
            pass

    stats = build_stats(needs, volunteers, logs)
    narrative = gemini_service.generate_impact_narrative(stats)

    # Generate PDF with reportlab
    try:
        from reportlab.lib.pagesizes import A4
        from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
        from reportlab.lib.units import cm
        from reportlab.lib import colors
        from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
        from reportlab.lib.enums import TA_CENTER, TA_LEFT

        buffer = io.BytesIO()
        doc = SimpleDocTemplate(buffer, pagesize=A4,
                                rightMargin=2*cm, leftMargin=2*cm,
                                topMargin=2*cm, bottomMargin=2*cm)

        styles = getSampleStyleSheet()
        title_style = ParagraphStyle("Title", parent=styles["Title"],
                                     fontSize=26, textColor=colors.HexColor("#1a73e8"),
                                     spaceAfter=6, alignment=TA_CENTER)
        subtitle_style = ParagraphStyle("Sub", parent=styles["Normal"],
                                        fontSize=12, textColor=colors.HexColor("#5f6368"),
                                        alignment=TA_CENTER, spaceAfter=20)
        heading_style = ParagraphStyle("H2", parent=styles["Heading2"],
                                       fontSize=16, textColor=colors.HexColor("#1a73e8"),
                                       spaceBefore=16, spaceAfter=8)
        body_style = ParagraphStyle("Body", parent=styles["Normal"],
                                    fontSize=11, leading=16, spaceAfter=10)

        story = []
        story.append(Paragraph("Community Needs Platform", title_style))
        story.append(Paragraph(f"Impact Report — {datetime.now().strftime('%B %Y')}", subtitle_style))
        story.append(HRFlowable(width="100%", thickness=2, color=colors.HexColor("#1a73e8")))
        story.append(Spacer(1, 20))

        # Key Stats Table
        story.append(Paragraph("📊 Key Impact Metrics", heading_style))
        table_data = [
            ["Metric", "Value"],
            ["People Helped", f"{stats['people_helped']:,}"],
            ["Tasks Completed", f"{stats['tasks_completed']}"],
            ["Volunteer Hours", f"{stats['volunteer_hours']}"],
            ["Active Volunteers", f"{stats['active_volunteers']}"],
            ["Total Needs Recorded", f"{stats['total_needs']}"],
            ["Top Categories", ", ".join(stats["top_categories"]) or "N/A"],
        ]
        table = Table(table_data, colWidths=[9*cm, 8*cm])
        table.setStyle(TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#1a73e8")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
            ("FONTSIZE", (0, 0), (-1, 0), 12),
            ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.HexColor("#f8f9fa"), colors.white]),
            ("FONTNAME", (0, 1), (-1, -1), "Helvetica"),
            ("FONTSIZE", (0, 1), (-1, -1), 11),
            ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#dadce0")),
            ("PADDING", (0, 0), (-1, -1), 8),
            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ]))
        story.append(table)
        story.append(Spacer(1, 20))

        # Category Breakdown
        if stats["category_breakdown"]:
            story.append(Paragraph("📋 Needs by Category", heading_style))
            cat_data = [["Category", "Count"]]
            for cat, count in sorted(stats["category_breakdown"].items(), key=lambda x: x[1], reverse=True):
                cat_data.append([cat, str(count)])
            cat_table = Table(cat_data, colWidths=[9*cm, 8*cm])
            cat_table.setStyle(TableStyle([
                ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#34a853")),
                ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
                ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.HexColor("#f8f9fa"), colors.white]),
                ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#dadce0")),
                ("PADDING", (0, 0), (-1, -1), 8),
            ]))
            story.append(cat_table)
            story.append(Spacer(1, 20))

        # AI Narrative
        story.append(Paragraph("✍️ Impact Narrative", heading_style))
        for para in narrative.split("\n\n"):
            if para.strip():
                story.append(Paragraph(para.strip(), body_style))

        # Footer
        story.append(Spacer(1, 30))
        story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#dadce0")))
        story.append(Paragraph(
            f"Generated by Community Needs Platform • {datetime.now().strftime('%d %B %Y, %I:%M %p')}",
            ParagraphStyle("Footer", parent=styles["Normal"], fontSize=9,
                           textColor=colors.HexColor("#9aa0a6"), alignment=TA_CENTER)
        ))

        doc.build(story)
        buffer.seek(0)

        filename = f"impact_report_{datetime.now().strftime('%Y%m%d')}.pdf"
        return StreamingResponse(
            buffer,
            media_type="application/pdf",
            headers={"Content-Disposition": f"attachment; filename={filename}"}
        )

    except ImportError:
        return {"error": "reportlab not installed. Run: pip install reportlab"}
    except Exception as e:
        return {"error": str(e)}
