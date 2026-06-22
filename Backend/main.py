from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import google.generativeai as genai
from dotenv import load_dotenv
import os

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise ValueError("GEMINI_API_KEY not found in .env file")

genai.configure(api_key=api_key)
model = genai.GenerativeModel("gemini-2.5-flash")

@app.get("/")
def home():
    return {"message": "AI Code Reviewer Running"}

@app.post("/analyze")
async def analyze_code(file: UploadFile = File(...)):
    try:
        code = (await file.read()).decode("utf-8")

        prompt = f"""You are a senior software engineer and code reviewer.

Review the following code.

Provide:
1. Bugs
2. Security Issues
3. Performance Improvements
4. Code Quality Suggestions
5. Best Practices

Code:

{code}
"""

        response = model.generate_content(prompt)

        return {
            "success": True,
            "review": response.text
        }

    except Exception as e:
        return {
            "success": False,
            "error": str(e)
        }
