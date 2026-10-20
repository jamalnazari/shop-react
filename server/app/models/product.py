from typing import Optional
from pydantic import BaseModel, Field

class ProductBase(BaseModel):
    name: str = Field(..., description="نام محصول")
    price: float = Field(..., description="قیمت محصول به تومان")
    description: Optional[str] = Field("", description="توضیحات محصول")
    category: str = Field(..., description="دسته‌بندی محصول (mobile, laptop, poushak, ...)")
    image: Optional[str] = Field("", description="آدرس کامل یا نام تصویر محصول")

class ProductCreate(ProductBase):
    pass

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    price: Optional[float] = None
    description: Optional[str] = None
    category: Optional[str] = None
    image: Optional[str] = None

class ProductResponse(ProductBase):
    id: str
