from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models import Match
from app.schemas import MatchCreate, MatchResponse

router = APIRouter(prefix="/matches")


@router.post("", response_model=MatchResponse, status_code=201)
async def create_match(
    payload: MatchCreate,
    db: AsyncSession = Depends(get_db),
) -> MatchResponse:
    row = Match(
        device_id=payload.device_id,
        mode=payload.mode,
        outcome=payload.outcome,
    )
    db.add(row)
    await db.commit()
    await db.refresh(row)
    return MatchResponse.model_validate(row)
