from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

import models
from auth import CurrentUser
from database import get_db
from schemas import TaskCreate, TaskResponse, TaskUpdate

router = APIRouter()


# ✅ CREATE TASK
@router.post("", response_model=TaskResponse, status_code=201)
async def create_task(
    task: TaskCreate,
    db: Annotated[AsyncSession, Depends(get_db)],
    user: CurrentUser,
):
    new_task = models.Task(
        title=task.title,
        description=task.description,
        user_id=user.id,
    )

    db.add(new_task)
    await db.commit()
    await db.refresh(new_task)

    return new_task


# ✅ GET ALL TASKS (only current user's tasks)
@router.get("", response_model=list[TaskResponse])
async def get_tasks(
    db: Annotated[AsyncSession, Depends(get_db)],
    user: CurrentUser,
):
    result = await db.execute(
        select(models.Task).where(models.Task.user_id == user.id)
    )
    return result.scalars().all()


# ✅ GET SINGLE TASK
@router.get("/{task_id}", response_model=TaskResponse)
async def get_task(
    task_id: int,
    db: Annotated[AsyncSession, Depends(get_db)],
    user: CurrentUser,
):
    result = await db.execute(
        select(models.Task).where(
            models.Task.id == task_id,
            models.Task.user_id == user.id
        )
    )
    task = result.scalars().first()

    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    return task


# ✅ UPDATE TASK
@router.put("/{task_id}", response_model=TaskResponse)
async def update_task(
    task_id: int,
    task: TaskUpdate,
    db: Annotated[AsyncSession, Depends(get_db)],
    user: CurrentUser,
):
    result = await db.execute(
        select(models.Task).where(
            models.Task.id == task_id,
            models.Task.user_id == user.id
        )
    )
    existing_task = result.scalars().first()

    if not existing_task:
        raise HTTPException(status_code=404, detail="Task not found")

    # 🔹 Update fields if provided
    if task.title is not None:
        existing_task.title = task.title

    if task.description is not None:
        existing_task.description = task.description

    await db.commit()
    await db.refresh(existing_task)

    return existing_task


# ✅ DELETE TASK (user can delete only their own task)
@router.delete("/{task_id}")
async def delete_task(
    task_id: int,
    db: Annotated[AsyncSession, Depends(get_db)],
    user: CurrentUser,
):
    result = await db.execute(
        select(models.Task).where(
            models.Task.id == task_id,
            models.Task.user_id == user.id
        )
    )
    task = result.scalars().first()

    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    await db.delete(task)
    await db.commit()

    return {"message": "Task deleted successfully"}