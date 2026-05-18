import os
import requests
from dotenv import load_dotenv

load_dotenv()

RAG_SERVER_URL = os.getenv("RAG_SERVER_URL")


def post(endpoint: str, data: dict):
    try:
        url = f"{RAG_SERVER_URL}{endpoint}"

        res = requests.post(
            url,
            json=data,
            timeout=300
        )

        res.raise_for_status()
        return res.json()

    except requests.exceptions.RequestException as e:
        print(f"[RAG CLIENT ERROR] {e}")
        return {
            "answer": "Terjadi kesalahan saat menghubungi server RAG",
            "chunks_used": []
        }


def run_rag_api(question: str, query_id: str = None):
    return post("/rag", {
        "question": question,
        "query_id": query_id or 1,
        "use_colbert": True
    })