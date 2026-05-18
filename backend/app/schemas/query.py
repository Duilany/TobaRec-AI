from pydantic import BaseModel
from typing import Optional

class QueryRequest(BaseModel):
    user_id: Optional[str] = None
    query: str


class QueryResponse(BaseModel):
    query_id: Optional[str] = None
    answer: str
    chunks_used: list[str]
