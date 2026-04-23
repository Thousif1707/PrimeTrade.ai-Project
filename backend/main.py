from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

import models  # 🔥 IMPORTANT (registers models)
from database import engine
from models import Base
from routers import users, tasks


# 🔹 Lifespan (startup + shutdown)
@asynccontextmanager
async def lifespan(app: FastAPI):
    print("🚀 Creating tables...")

    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    yield

    await engine.dispose()


# 🔹 Create FastAPI app
app = FastAPI(
    title="Task Management API",
    version="1.0.0",
    lifespan=lifespan
)


# 🔥 CORS (FINAL FIXED VERSION)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# 🔹 Routes
app.include_router(
    users.router,
    prefix="/api/users",
    tags=["Users"]
)

app.include_router(
    tasks.router,
    prefix="/api/tasks",
    tags=["Tasks"]
)


# 🔹 Root endpoint
@app.get("/")
async def root():
    return {"message": "API is running successfully"}