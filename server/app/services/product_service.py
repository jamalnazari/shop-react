import uuid
from pathlib import Path
from typing import List, Optional
from app.config import settings
from app.database import db
from app.models.product import ProductCreate, ProductUpdate

IMAGE_EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp", ".svg", ".gif"}


class ProductService:
    @staticmethod
    def get_all(category: Optional[str] = None, search: Optional[str] = None) -> List[dict]:
        data = db.load()
        products = data.get("products", [])

        if category:
            products = [p for p in products if p.get("category") == category]

        if search:
            s = search.lower()
            products = [
                p for p in products
                if s in str(p.get("name", "")).lower() or s in str(p.get("description", "")).lower()
            ]

        return products

    @staticmethod
    def get_by_id(product_id: str) -> Optional[dict]:
        data = db.load()
        for p in data.get("products", []):
            if str(p.get("id")) == str(product_id):
                return p
        return None

    @staticmethod
    def create(product_in: ProductCreate) -> dict:
        data = db.load()
        products = data.get("products", [])

        product_dict = product_in.model_dump()
        product_dict["id"] = uuid.uuid4().hex[:11]

        # تبدیل نام عکس نسبی به آدرس کامل
        raw_image = (product_dict.get("image") or "").strip()
        if raw_image and not raw_image.startswith(("http://", "https://")):
            suffix = Path(raw_image).suffix.lower()
            img_filename = raw_image if suffix in IMAGE_EXTENSIONS else f"{raw_image}.png"
            product_dict["image"] = f"{settings.PUBLIC_BASE_URL}/{product_dict['category']}/{img_filename}"

        products.append(product_dict)
        data["products"] = products
        db.save(data)
        return product_dict

    @staticmethod
    def update(product_id: str, update_in: ProductUpdate) -> Optional[dict]:
        data = db.load()
        products = data.get("products", [])

        for i, p in enumerate(products):
            if str(p.get("id")) == str(product_id):
                update_data = update_in.model_dump(exclude_unset=True)
                products[i].update(update_data)
                data["products"] = products
                db.save(data)
                return products[i]
        return None

    @staticmethod
    def delete(product_id: str) -> bool:
        data = db.load()
        products = data.get("products", [])
        initial_count = len(products)
        products = [p for p in products if str(p.get("id")) != str(product_id)]

        if len(products) == initial_count:
            return False

        data["products"] = products
        db.save(data)
        return True


product_service = ProductService()
