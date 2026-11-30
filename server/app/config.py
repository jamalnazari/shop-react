import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent


class Settings:
    PROJECT_NAME: str = "فروشگاه دیجی‌کالا | API بک‌اند"
    VERSION: str = "1.0.0"
    DESCRIPTION: str = "سرویس بک‌اند استاندارد و مقیاس‌پذیر با FastAPI برای فروشگاه React"
    HOST: str = os.getenv("HOST", "0.0.0.0")
    PORT: int = int(os.getenv("PORT", "3001"))
    PUBLIC_BASE_URL: str = os.getenv("PUBLIC_BASE_URL", f"http://localhost:{PORT}").rstrip("/")

    DB_FILE: Path = BASE_DIR / "db.json"
    IMAGES_DIR: Path = BASE_DIR / "images"

    CORS_ORIGINS: list[str] = [
        origin.strip()
        for origin in os.getenv(
            "CORS_ORIGINS",
            "http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173,http://localhost:3000",
        ).split(",")
        if origin.strip()
    ]


settings = Settings()
