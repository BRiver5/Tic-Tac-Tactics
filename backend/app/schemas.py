from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field


class MatchCreate(BaseModel):
    device_id: str = Field(min_length=8, max_length=64)
    mode: Literal["cpu", "2player"]
    outcome: Literal["win", "loss", "draw"]


class MatchResponse(BaseModel):
    model_config = {"from_attributes": True}

    id: int
    device_id: str
    mode: str
    outcome: str
    created_at: datetime


class StatsResponse(BaseModel):
    wins: int
    losses: int
    draws: int


class HealthResponse(BaseModel):
    status: str
