from typing import List, Optional
from pydantic import BaseModel, field_validator

class ProjectRequest(BaseModel):
    project: str
    target_role: str
    project_name: Optional[str] = ""
    technologies: Optional[List[str]] = []
    key_features: Optional[str] = ""

    @field_validator("project", "target_role", mode="before")
    @classmethod
    def validate_required_fields(cls, v, info):
        if not isinstance(v, str) or not v.strip():
            name = "Original project description" if info.field_name == "project" else "Target role"
            raise ValueError(f"{name} is required and cannot be empty.")
        return v.strip()

    @field_validator("project_name", "key_features", mode="before")
    @classmethod
    def clean_optional_strings(cls, v):
        if v is None:
            return ""
        return str(v).strip()

    @field_validator("technologies", mode="before")
    @classmethod
    def clean_technologies(cls, v):
        if v is None:
            return []
        if isinstance(v, str):
            v = [t.strip() for t in v.split(",") if t.strip()]
        if isinstance(v, list):
            return [str(t).strip() for t in v if str(t).strip()]
        return []
