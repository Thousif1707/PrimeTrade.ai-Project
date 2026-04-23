from pydantic import BaseModel, EmailStr, Field


# 🔹 ================= USER =================

class UserBase(BaseModel):
    username: str = Field(min_length=1, max_length=50)
    email: EmailStr


class UserCreate(UserBase):
    password: str = Field(min_length=8)


class UserResponse(BaseModel):
    id: int
    username: str
    email: EmailStr
    role: str

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str


# 🔹 ================= TASK (CRUD) =================

class TaskBase(BaseModel):
    title: str = Field(min_length=1, max_length=100)
    description: str | None = None


# 🔹 Create Task
class TaskCreate(TaskBase):
    pass


# 🔹 Update Task
class TaskUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=100)
    description: str | None = None


# 🔹 Response
class TaskResponse(TaskBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True