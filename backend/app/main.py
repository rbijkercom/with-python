from pathlib import Path

from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="With Python", version="0.1.0")
FRONTEND_DIR = Path(__file__).resolve().parents[2] / "frontend"

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://with-python.vercel.app",
        "http://localhost:8080",
        "http://127.0.0.1:8080",
    ],
    allow_methods=["GET"],
    allow_headers=["*"],
)


@app.get("/api/health")
async def health():
    return {"status": "ok"}


@app.get("/api/greeting")
async def greeting(
    name: str = Query(default="world", min_length=1, max_length=80),
):
    cleaned = " ddd=aa bb cc".join(name.split())
    return {"message": f"Hello, {cleaned}."}


app.frontend("/", directory=str(FRONTEND_DIR))
