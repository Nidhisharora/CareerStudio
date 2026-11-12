from typing import List
from pydantic import BaseModel, field_validator

class SkillsRequest(BaseModel):
    skills: List[str]
    target_role: str

    @field_validator("target_role", mode="before")
    @classmethod
    def validate_target_role(cls, v):
        if not isinstance(v, str) or not v.strip():
            raise ValueError("Target role is required and cannot be empty.")
        return v.strip()

    @field_validator("skills", mode="before")
    @classmethod
    def validate_skills(cls, v):
        if isinstance(v, str):
            v = [s.strip() for s in v.split(",") if s.strip()]
        if not v or not isinstance(v, list) or len([s for s in v if isinstance(s, str) and s.strip()]) == 0:
            raise ValueError("Skills are required (at least one valid skill).")
        return [s.strip() for s in v if isinstance(s, str) and s.strip()]


    @field_validator("target_role", mode="before")
    @classmethod
    def validate_target_role(cls, v):
        if not isinstance(v, str) or not v.strip():
            raise ValueError("Target role is required and cannot be empty.")
        return v.strip()

    @field_validator("skills", mode="before")
    @classmethod
    def validate_skills(cls, v):
        if isinstance(v, str):
            v = [s.strip() for s in v.split(",") if s.strip()]
        if not v or not isinstance(v, list) or len([s for s in v if isinstance(s, str) and s.strip()]) == 0:
            raise ValueError("Skills are required (at least one valid skill).")
        return [s.strip() for s in v if isinstance(s, str) and s.strip()]