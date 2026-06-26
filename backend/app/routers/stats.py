from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models import Match
from app.schemas import StatsResponse

router = APIRouter(prefix="/stats")


@router.get("/{device_id}", response_model=StatsResponse)
async def get_stats(
    device_id: str,
    db: AsyncSession = Depends(get_db),
) -> StatsResponse:
    result = await db.scalars(select(Match).where(Match.device_id == device_id))
    matches = result.all()
    return StatsResponse(
        wins=sum(1 for m in matches if m.outcome == "win"),
        losses=sum(1 for m in matches if m.outcome == "loss"),
        draws=sum(1 for m in matches if m.outcome == "draw"),
    )
