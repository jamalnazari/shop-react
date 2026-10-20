from typing import List, Optional
from fastapi import APIRouter, HTTPException, Query, status
from app.models.product import ProductCreate, ProductUpdate, ProductResponse
from app.services.product_service import product_service

router = APIRouter(prefix="/products", tags=["محصولات"])

@router.get("", response_model=List[ProductResponse], summary="دریافت لیست محصولات")
def get_products(
    category: Optional[str] = Query(None, description="فیلتر بر اساس دسته‌بندی"),
    search: Optional[str] = Query(None, description="جستجو در نام یا توضیحات"),
):
    return product_service.get_all(category=category, search=search)

@router.get("/{product_id}", response_model=ProductResponse, summary="دریافت یک محصول با شناسه")
def get_product(product_id: str):
    product = product_service.get_by_id(product_id)
    if not product:
        raise HTTPException(status_code=404, detail="محصول مورد نظر یافت نشد")
    return product

@router.post("", response_model=ProductResponse, status_code=status.HTTP_201_CREATED, summary="افزودن محصول جدید")
def create_product(product_in: ProductCreate):
    return product_service.create(product_in)

@router.put("/{product_id}", response_model=ProductResponse, summary="ویرایش کامل محصول")
def update_product(product_id: str, update_in: ProductUpdate):
    updated = product_service.update(product_id, update_in)
    if not updated:
        raise HTTPException(status_code=404, detail="محصول برای ویرایش پیدا نشد")
    return updated

@router.delete("/{product_id}", status_code=status.HTTP_200_OK, summary="حذف محصول")
def delete_product(product_id: str):
    success = product_service.delete(product_id)
    if not success:
        raise HTTPException(status_code=404, detail="محصول برای حذف پیدا نشد")
    return {"message": "محصول با موفقیت حذف شد", "id": product_id}
