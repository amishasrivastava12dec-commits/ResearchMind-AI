from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.database.models import ResearchHistory

from app.services.arxiv_service import search_papers

from app.services.groq_service import (
    generate_research_report,
    calculate_grounding_score
)

from app.services.citation_service import (
    generate_apa_citations
)

from app.services.analysis_service import (
    analyze_contradictions
)


router = APIRouter()


# =========================================
# RESEARCH REQUEST
# =========================================

class ResearchRequest(BaseModel):
    topic: str
    username: str | None = None

    # Selected report language
    language: str = "English"


# =========================================
# GENERATE RESEARCH
# =========================================

@router.post("/research")
def research(
    request: ResearchRequest,
    db: Session = Depends(get_db)
):

    # -----------------------------------------
    # SEARCH ACADEMIC PAPERS
    # -----------------------------------------

    papers = search_papers(request.topic)

    if not papers:
        raise HTTPException(
            status_code=503,
            detail=(
                "Research paper service is temporarily unavailable. "
                "Please try again in a moment."
            )
        )

    # -----------------------------------------
    # GENERATE APA CITATIONS
    # -----------------------------------------

    citations = generate_apa_citations(
        papers
    )

    # -----------------------------------------
    # GENERATE RESEARCH REPORT
    # IN SELECTED LANGUAGE
    # -----------------------------------------

    report = generate_research_report(
        request.topic,
        papers,
        request.language
    )

    # -----------------------------------------
    # CALCULATE SOURCE-GROUNDING SCORE
    # -----------------------------------------

    accuracy = calculate_grounding_score(
        report,
        papers
    )

    # -----------------------------------------
    # ANALYZE CONTRADICTIONS
    # -----------------------------------------

    analysis = analyze_contradictions(
    papers,
    request.language
)

    # -----------------------------------------
    # SAVE SEARCH HISTORY
    # -----------------------------------------

    if request.username:

        history = ResearchHistory(
            topic=request.topic,
            report=report,
            username=request.username
        )

        db.add(history)
        db.commit()

    # -----------------------------------------
    # RETURN COMPLETE RESULT
    # -----------------------------------------

    return {
        "topic": request.topic,
        "language": request.language,
        "report": report,
        "papers": papers,
        "citations": citations,
        "analysis": analysis,
        "accuracy": accuracy
    }


# =========================================
# GET SEARCH HISTORY
# =========================================

@router.get("/history/{username}")
def get_history(
    username: str,
    db: Session = Depends(get_db)
):

    history = (
        db.query(ResearchHistory)
        .filter(
            ResearchHistory.username == username
        )
        .order_by(
            ResearchHistory.id.desc()
        )
        .all()
    )

    return [
        {
            "id": item.id,
            "topic": item.topic,
            "report": item.report
        }
        for item in history
    ]


# =========================================
# DELETE ONE HISTORY ITEM
# =========================================

@router.delete("/history/{username}/{history_id}")
def delete_history(
    username: str,
    history_id: int,
    db: Session = Depends(get_db)
):

    item = (
        db.query(ResearchHistory)
        .filter(
            ResearchHistory.id == history_id,
            ResearchHistory.username == username
        )
        .first()
    )

    if not item:
        raise HTTPException(
            status_code=404,
            detail="History item not found."
        )

    db.delete(item)
    db.commit()

    return {
        "message": "History item deleted successfully."
    }


# =========================================
# DELETE ALL HISTORY
# =========================================

@router.delete("/history/{username}")
def delete_all_history(
    username: str,
    db: Session = Depends(get_db)
):

    db.query(
        ResearchHistory
    ).filter(
        ResearchHistory.username == username
    ).delete()

    db.commit()

    return {
        "message": "All history deleted successfully."
    }