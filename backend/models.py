from sqlalchemy import Integer, String, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base


# 🔹 USER MODEL
class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)

    username: Mapped[str] = mapped_column(
        String(50), unique=True, nullable=False
    )

    email: Mapped[str] = mapped_column(
        String(120), unique=True, nullable=False
    )

    password_hash: Mapped[str] = mapped_column(
        String(200), nullable=False
    )

    # 🔥 ROLE (IMPORTANT)
    role: Mapped[str] = mapped_column(
        String(20), default="user", nullable=False
    )

    # 🔹 Relationship with tasks
    tasks: Mapped[list["Task"]] = relationship(
        back_populates="owner",
        cascade="all, delete-orphan"
    )


# 🔹 TASK MODEL (CRUD ENTITY)
class Task(Base):
    __tablename__ = "tasks"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)

    title: Mapped[str] = mapped_column(
        String(100), nullable=False
    )

    description: Mapped[str] = mapped_column(
        String(255), nullable=True
    )

    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        nullable=False
    )

    # 🔹 Relationship back to user
    owner: Mapped["User"] = relationship(back_populates="tasks")