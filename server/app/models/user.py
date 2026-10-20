from pydantic import BaseModel, Field

class UserBase(BaseModel):
    phone: str = Field(..., description="شماره موبایل کاربر")

class UserCreate(UserBase):
    pass

class UserResponse(UserBase):
    id: str
