from sqlalchemy import text
from app.db.postgres import engine

with engine.connect() as conn:
    result = conn.execute(text("SELECT 1"))
    print("DB CONNECTED:", result.scalar())
