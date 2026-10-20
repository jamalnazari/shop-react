import json
import threading
from typing import Dict, Any
from app.config import settings

db_lock = threading.Lock()

class DatabaseManager:
    """مدیریت ماندگاری داده‌ها با قفل همزمانی Thread-safe"""
    
    @staticmethod
    def load() -> Dict[str, Any]:
        with db_lock:
            if not settings.DB_FILE.exists():
                return {"products": [], "users": []}
            try:
                with open(settings.DB_FILE, "r", encoding="utf-8") as f:
                    return json.load(f)
            except Exception as e:
                print(f"Error loading {settings.DB_FILE}: {e}")
                return {"products": [], "users": []}

    @staticmethod
    def save(data: Dict[str, Any]) -> None:
        with db_lock:
            with open(settings.DB_FILE, "w", encoding="utf-8") as f:
                json.dump(data, f, ensure_ascii=False, indent=2)

db = DatabaseManager()
