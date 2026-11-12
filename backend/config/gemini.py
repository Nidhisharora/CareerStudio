import os
from pathlib import Path
from dotenv import load_dotenv
from google import genai

# Load .env from backend directory as well as current working directory
env_path = Path(__file__).resolve().parent.parent / ".env"
if env_path.exists():
    load_dotenv(dotenv_path=env_path)
load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")
if not api_key:
    print("WARNING: GEMINI_API_KEY is not set in environment or .env file.")

# Initialize the Gemini client once and reuse it across all requests
client = genai.Client(api_key=api_key or "DUMMY_API_KEY")

# Fast, low-latency Flash models supported by google-genai
PRIMARY_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")

FALLBACK_MODELS = [
    PRIMARY_MODEL,
    "gemini-3.1-flash-lite",
    "gemini-flash-lite-latest",
]
# Remove duplicates while preserving priority order
FALLBACK_MODELS = list(dict.fromkeys(FALLBACK_MODELS))
