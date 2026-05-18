from fastapi import APIRouter
from app.schemas.query import QueryRequest, QueryResponse
from app.service.rag_client import run_rag_api

router = APIRouter(prefix="/rag", tags=["RAG"])


@router.post("/query", response_model=QueryResponse)
def query_rag(payload: QueryRequest):

    result = run_rag_api(payload.query)

    return {
        "query_id": None,
        "answer": result.get("answer", ""),
        "chunks_used": result.get("chunks_used", [])
    }