from typing import List
from fastapi import APIRouter, HTTPException, status
from app.models.user import UserCreate, UserResponse
from app.services.user_service import user_service

router = APIRouter(prefix="/users", tags=["کاربران"])

@router.get("", response_model=List[UserResponse], summary="دریافت لیست تمام کاربران")
def get_users():
    return user_service.get_all()

@router.get("/{user_id}", response_model=UserResponse, summary="دریافت یک کاربر با شناسه")
def get_user(user_id: str):
    user = user_service.get_by_id(user_id)
    if not user:
        raise HTTPException(status_code=404, detail="کاربر پیدا نشد")
    return user

@router.post("", response_model=UserResponse, status_code=status.HTTP_201_CREATED, summary="ایجاد یا ثبت‌نام کاربر")
def create_user(user_in: UserCreate):
    return user_service.get_or_create(user_in)
