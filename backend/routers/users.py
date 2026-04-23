from datetime import timedelta
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

import models
from auth import CurrentUser, create_access_token, hash_password, verify_password
from config import settings
from database import get_db
from schemas import Token, UserCreate, UserResponse

router = APIRouter()


# ✅ REGISTER USER
@router.post("", response_model=UserResponse, status_code=201)
async def register_user(
    user: UserCreate,
    db: Annotated[AsyncSession, Depends(get_db)],
):
    # Check username
    result = await db.execute(
        select(models.User).where(
            func.lower(models.User.username) == user.username.lower()
        )
    )
    if result.scalars().first():
        raise HTTPException(status_code=400, detail="Username already exists")

    # Check email
    result = await db.execute(
        select(models.User).where(
            func.lower(models.User.email) == user.email.lower()
        )
    )
    if result.scalars().first():
        raise HTTPException(status_code=400, detail="Email already registered")

    # Create user (default role = user)
    new_user = models.User(
        username=user.username,
        email=user.email.lower(),
        password_hash=hash_password(user.password),
        role="user",
    )

    db.add(new_user)
    await db.commit()
    await db.refresh(new_user)

    return new_user


# ✅ LOGIN (JWT)
@router.post("/token", response_model=Token)
async def login(
    form_data: Annotated[OAuth2PasswordRequestForm, Depends()],
    db: Annotated[AsyncSession, Depends(get_db)],
):
    result = await db.execute(
        select(models.User).where(
            func.lower(models.User.email) == form_data.username.lower()
        )
    )
    user = result.scalars().first()

    if not user or not verify_password(form_data.password, user.password_hash):
        raise HTTPException(
            status_code=401,
            detail="Incorrect email or password",
        )

    access_token = create_access_token(
        data={
            "sub": str(user.id),
            "role": user.role,  # 🔥 Role included
        },
        expires_delta=timedelta(minutes=settings.access_token_expire_minutes),
    )

    return {"access_token": access_token, "token_type": "bearer"}


# ✅ GET CURRENT USER
@router.get("/me", response_model=UserResponse)
async def get_current_user(current_user: CurrentUser):
    return current_user


# 🔥 ROLE-BASED ACCESS (ADMIN ONLY)
@router.get("/admin")
async def admin_only(current_user: CurrentUser):
    if current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin access required",
        )
    return {"message": "Welcome Admin"}