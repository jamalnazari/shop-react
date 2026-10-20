from typing import List, Optional
from app.database import db
from app.models.user import UserCreate

class UserService:
    @staticmethod
    def get_all() -> List[dict]:
        data = db.load()
        return data.get("users", [])

    @staticmethod
    def get_by_id(user_id: str) -> Optional[dict]:
        data = db.load()
        for u in data.get("users", []):
            if str(u.get("id")) == str(user_id):
                return u
        return None

    @staticmethod
    def get_or_create(user_in: UserCreate) -> dict:
        data = db.load()
        users = data.get("users", [])

        # بررسی وجود کاربر با همان شماره تلفن
        for u in users:
            if u.get("phone") == user_in.phone:
                return u

        new_id = str(len(users) + 1)
        user_dict = user_in.model_dump()
        user_dict["id"] = new_id

        users.append(user_dict)
        data["users"] = users
        db.save(data)
        return user_dict

user_service = UserService()
