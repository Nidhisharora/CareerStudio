from typing import List, Optional
from pydantic import BaseModel, field_validator

class ResumeRequest(BaseModel):
    name: str
    target_role: str
    education: str
    experience: str
    skills: List[str]
    projects: Optional[List[str]] = []
    achievements: Optional[List[str]] = []

    @field_validator("name", "target_role", "education", "experience", mode="before")
    @classmethod
    def validate_non_empty_str(cls, v, info):
        if not isinstance(v, str) or not v.strip():
            raise ValueError(f"{info.field_name.replace('_', ' ').capitalize()} is required and cannot be empty.")
        return v.strip()

    @field_validator("skills", mode="before")
    @classmethod
    def validate_skills(cls, v):
        if isinstance(v, str):
            v = [s.strip() for s in v.split(",") if s.strip()]
        if not v or not isinstance(v, list) or len([s for s in v if isinstance(s, str) and s.strip()]) == 0:
            raise ValueError("Technical skills are required (at least one valid skill).")
        return [s.strip() for s in v if isinstance(s, str) and s.strip()]

    @field_validator("projects", "achievements", mode="before")
    @classmethod
    def clean_string_list(cls, v):
        if v is None:
            return []
        if isinstance(v, str):
            v = [item.strip() for item in v.split(",") if item.strip()]
        if isinstance(v, list):
            return [str(item).strip() for item in v if str(item).strip()]
        return []


class CoverLetterRequest(ResumeRequest):
    @field_validator("projects", mode="before")
    @classmethod
    def validate_cover_letter_projects(cls, v):
        cleaned = ResumeRequest.clean_string_list(v)
        if not cleaned:
            raise ValueError("Projects are required for generating a personalized cover letter.")
        return cleaned

    @field_validator("achievements", mode="before")
    @classmethod
    def validate_cover_letter_achievements(cls, v):
        cleaned = ResumeRequest.clean_string_list(v)
        if not cleaned:
            raise ValueError("Achievements are required for generating a personalized cover letter.")
        return cleaned
