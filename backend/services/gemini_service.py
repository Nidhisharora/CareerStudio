import time
from typing import Tuple
from config.gemini import client, FALLBACK_MODELS
from google.genai import types

async def generate_content(prompt: str, max_output_tokens: int, temperature: float = 0.7) -> Tuple[str, float]:
    """
    Executes asynchronous Gemini generation with automatic fallback models
    and measures actual generation duration.
    """
    last_error = None
    start = time.perf_counter()

    for model_name in FALLBACK_MODELS:
        try:
            config = types.GenerateContentConfig(
                max_output_tokens=max_output_tokens,
                temperature=temperature,
            )
            response = await client.aio.models.generate_content(
                model=model_name,
                contents=prompt,
                config=config,
            )
            elapsed = time.perf_counter() - start
            print(f"[Gemini] {model_name} generated response in {elapsed:.2f}s")
            
            output_text = response.text.strip() if response.text else "No content returned by model."
            return output_text, elapsed

        except Exception as e:
            last_error = e
            msg = str(e)
            print(f"[Gemini Warning] Model {model_name} failed: {msg}")
            # If rate limited or unavailable, try next fallback model
            continue

    elapsed = time.perf_counter() - start
    err_str = str(last_error) if last_error else "Unknown error"
    if "429" in err_str or "quota" in err_str.lower():
        return "⚠️ Gemini API quota exceeded. Please wait a moment or check your API key quota.", elapsed
    if "503" in err_str or "unavailable" in err_str.lower():
        return "⚠️ Gemini service is currently under high demand. Please try again in a few moments.", elapsed
    return f"Error generating content: {err_str}", elapsed


async def generate_summary(data) -> Tuple[str, float]:
    """Generates an ATS-friendly resume summary (150-200 words)."""
    skills_str = ", ".join(data.skills) if data.skills else "N/A"
    projects_str = ", ".join(data.projects) if data.projects else "N/A"
    achievements_str = ", ".join(data.achievements) if data.achievements else "N/A"

    prompt = f"""You are an expert HR recruiter and professional resume writer.
Write a powerful, ATS-friendly resume summary (150-200 words) tailored to the target role below.

## Candidate Profile
- **Target Role:** {data.target_role}
- **Candidate Name:** {data.name}
- **Education:** {data.education}
- **Experience:** {data.experience}
- **Technical Skills:** {skills_str}
- **Projects:** {projects_str}
- **Achievements:** {achievements_str}

Instructions:
1. Start directly with the markdown header:
   # Professional Summary
2. Write a cohesive, compelling summary strictly between 150 and 200 words.
3. Highlight core competencies, technical skills, and key impacts in **bold**.
4. Maintain a confident, professional executive tone.
5. Do not invent unmentioned facts or use HTML tags."""

    return await generate_content(prompt, max_output_tokens=450)


async def generate_cover_letter(data) -> Tuple[str, float]:
    """Generates a professional, personalized cover letter (250-350 words)."""
    skills_str = ", ".join(data.skills) if data.skills else "N/A"
    projects_str = ", ".join(data.projects) if data.projects else "N/A"
    achievements_str = ", ".join(data.achievements) if data.achievements else "N/A"

    prompt = f"""You are an executive career advisor.
Write a persuasive, tailored cover letter (250-350 words) in clean Markdown.

## Candidate Profile
- **Candidate Name:** {data.name}
- **Target Role:** {data.target_role}
- **Education:** {data.education}
- **Experience:** {data.experience}
- **Key Skills:** {skills_str}
- **Notable Projects:** {projects_str}
- **Achievements:** {achievements_str}

Structure:
# Cover Letter

Dear Hiring Manager,

[Engaging opening paragraph stating enthusiasm and qualifications for {data.target_role}]

[Body paragraph connecting proven experience, notable projects, and accomplishments with technical strengths in **bold**]

[Closing paragraph reiterating value proposition and enthusiasm for an interview]

Sincerely,
{data.name}

Guidelines:
- Length: strictly 250 to 350 words.
- Emphasize quantifiable accomplishments and skills in **bold**.
- Do not use HTML tags or generic filler."""

    return await generate_content(prompt, max_output_tokens=700)


async def improve_project(data) -> Tuple[str, float]:
    """Rewrites a project description for maximum ATS impact (100-150 words)."""
    tech_str = ", ".join(data.technologies) if getattr(data, "technologies", None) else ""
    project_name = getattr(data, "project_name", "") or "Featured Project"
    key_features = getattr(data, "key_features", "") or ""

    details = []
    if project_name:
        details.append(f"**Project Title:** {project_name}")
    if tech_str:
        details.append(f"**Technologies:** {tech_str}")
    if key_features:
        details.append(f"**Key Features:** {key_features}")
    details_block = "\n".join(details)

    prompt = f"""You are a senior tech recruiter and resume optimization expert.
Rewrite the project description below into a high-impact, ATS-optimized version (100-150 words) in Markdown.

## Project Details
{details_block}
**Target Role:** {data.target_role}
**Original Description:**
{data.project}

Instructions:
1. Start directly with:
   ## Improved Project Description
2. Write a crisp, action-oriented description strictly between 100 and 150 words.
3. Follow the Google XYZ formula (Accomplished [X], measured by [Y], by doing [Z]).
4. Highlight technical tools, architectures, and libraries in **bold**.
5. Do not hallucinate fictitious metrics not implied by the description."""

    return await generate_content(prompt, max_output_tokens=350)


async def enhance_skills(data) -> Tuple[str, float]:
    """Generates structured, categorized ATS skill recommendations."""
    skills_str = ", ".join(data.skills)

    prompt = f"""You are an ATS technical recruitment specialist.
Analyze and elevate the candidate's skills for the target role below into a structured, optimized showcase.

## Candidate Details
- **Target Role:** {data.target_role}
- **Current Skills:** {skills_str}

Instructions:
1. Start directly with:
   ## Enhanced Skills
2. Organize skills into 3-4 logical technical categories (e.g., Core Languages, Frameworks & Libraries, Cloud & DevOps, Database & Architecture).
3. Suggest a few high-value, role-relevant skills to bridge ATS gaps, highlighting additions in **bold**.
4. Provide a brief 2-bullet "ATS Optimization Tip" section at the end.
5. Keep the response concise, punchy, and structured. No HTML."""

    return await generate_content(prompt, max_output_tokens=450)
