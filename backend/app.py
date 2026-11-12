from fastapi import FastAPI, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from models.resume import ResumeRequest, CoverLetterRequest
from models.project import ProjectRequest
from models.skills import SkillsRequest
from services.gemini_service import (
    generate_summary,
    generate_cover_letter,
    improve_project,
    enhance_skills,
)

app = FastAPI(title="AI Resume & Cover Letter Generator API", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://airesume-coverlettergenerator-1.onrender.com",
        "*"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    errors = []
    for err in exc.errors():
        field = " -> ".join([str(loc) for loc in err["loc"] if loc != "body"])
        errors.append(f"{field}: {err['msg']}")
    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        content={
            "detail": errors,
            "message": "Form validation failed. Please check all required fields.",
        },
    )

@app.get("/")
async def home():
    return {"message": "Welcome to AI Resume & Cover Letter Generator API 🚀"}

@app.get("/health")
async def health():
    return {"status": "Server is running successfully!"}

@app.post("/generate-summary")
async def generate_resume_summary(data: ResumeRequest):
    summary, duration = await generate_summary(data)
    return {"summary": summary, "duration": round(duration, 2)}

@app.post("/generate-cover-letter")
async def generate_cover(data: CoverLetterRequest):
    cover_letter, duration = await generate_cover_letter(data)
    return {"cover_letter": cover_letter, "duration": round(duration, 2)}

@app.post("/improve-project")
async def improve_project_description(data: ProjectRequest):
    improved_project, duration = await improve_project(data)
    return {"improved_project": improved_project, "duration": round(duration, 2)}

@app.post("/enhance-skills")
async def enhance_user_skills(data: SkillsRequest):
    enhanced_skills, duration = await enhance_skills(data)
    return {"enhanced_skills": enhanced_skills, "duration": round(duration, 2)}
