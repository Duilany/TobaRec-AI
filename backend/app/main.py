from fastapi import FastAPI, HTTPException 
import requests
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uuid
from app.service.rag_client import run_rag_api
from app.service.auth import SERVER_URL, create_user, authenticate_user, get_sessions, save_chat, get_chat_history, get_profile
from typing import Optional

# ✅ RAG ROUTER (pakai API, bukan local RAG)
from app.api.query import router as rag_router


# ===== INIT FASTAPI =====
app = FastAPI(title="TA RAG System")


# ===== REGISTER RAG ROUTER =====
app.include_router(rag_router)


# ===== CORS =====
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://toba-rec-ai.vercel.app",
        "https://toba-rec-mq30b5hgo-duilanys-projects.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ===== SCHEMA =====
class RegisterRequest(BaseModel):
    name: str
    email: str
    password: str


class LoginRequest(BaseModel):
    email: str
    password: str


class ChatRequest(BaseModel):
    user_id: str
    session_id: str
    role: str
    message: str


# ===== ROOT =====
@app.get("/")
def root():
    return {"status": "local API running"}

@app.get("/health")
def health_check():
    return {"status": "ok"}

# ===== REGISTER =====
@app.post("/register")
def register(request: RegisterRequest):
    try:
        user = create_user(request.name, request.email, request.password)

        return user  # langsung dari server

    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


# ===== LOGIN =====
@app.post("/login")
def login(request: LoginRequest):

    user = authenticate_user(request.email, request.password)

    if not user:
        raise HTTPException(status_code=400, detail="Login gagal")

    return {
        **user,
        "session_id": str(uuid.uuid4())
    }

@app.get("/profile/{user_id}")
def get_profile(user_id: str):
    res = requests.get(
        f"{SERVER_URL}/auth/profile/{user_id}"
    )

    if res.status_code != 200:
        raise Exception(res.text)

    return res.json()

# ===== CHAT POST =====
@app.post("/chat")
def chat(request: ChatRequest):

    try:
        # 1. simpan pertanyaan user
        save_chat(
            request.user_id,
            request.session_id,
            request.role,
            request.message
        )

        # 2. panggil RAG
        rag_result = run_rag_api(request.message)

        answer = rag_result.get("answer", "")

        # 3. simpan jawaban bot
        save_chat(
            request.user_id,
            request.session_id,
            "assistant",
            answer
        )

        return {
            "answer": answer
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
# ===== CHAT HISTORY =====
@app.get("/chat")
def get_chat(user_id: str, session_id: Optional[str] = None):

    history = get_chat_history(user_id, session_id)

    return {
        "history": history
    }
    
@app.get("/chat/sessions")
def chat_sessions(user_id: str):
    try:
        sessions = get_sessions(user_id)
        return {"sessions": sessions}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))