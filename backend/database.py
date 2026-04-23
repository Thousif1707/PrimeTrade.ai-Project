from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine
from sqlalchemy.orm import DeclarativeBase

from config import settings


# 🔹 Create async engine
engine = create_async_engine(
    settings.database_url,
    echo=True,  # 🔥 shows SQL queries (useful for debugging)
)


# 🔹 Session factory
AsyncSessionLocal = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False,
)


# 🔹 Base model (for all tables)
class Base(DeclarativeBase):
    pass


# 🔹 Dependency (used in routes)
async def get_db():
    async with AsyncSessionLocal() as session:
        try:
            yield session
        finally:
            await session.close()