import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.config import settings
from app.routers import products_router, users_router


def create_application() -> FastAPI:
    """ایجاد نمونه اپلیکیشن FastAPI با تنظیمات و روت‌های ماژولار"""
    application = FastAPI(
        title=settings.PROJECT_NAME,
        version=settings.VERSION,
        description=settings.DESCRIPTION,
        docs_url="/docs",
        redoc_url="/redoc",
    )

    # تنظیمات میان‌افزار CORS (پشتیبانی کامل از پورت‌های لوکال و شبکه‌ی محلی)
    application.add_middleware(
        CORSMiddleware,
        allow_origins=settings.CORS_ORIGINS,
        allow_origin_regex=r"https?://.*",
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    # ثبت روت‌های ماژولار
    application.include_router(products_router)
    application.include_router(users_router)

    # سرویس‌دهی فایل‌های استاتیک تصاویر
    if settings.IMAGES_DIR.exists():
        application.mount("/images", StaticFiles(directory=str(settings.IMAGES_DIR)), name="images")

        # مانت زیرپوشه‌ها برای دسترسی مستقیم (/laptop, /mobile, /poushak, ...)
        for cat_dir in sorted(os.listdir(settings.IMAGES_DIR)):
            cat_path = settings.IMAGES_DIR / cat_dir
            if cat_path.is_dir():
                application.mount(f"/{cat_dir}", StaticFiles(directory=str(cat_path)), name=cat_dir)

    @application.get("/", summary="وضعیت سلامت سرور", tags=["عمومی"])
    def root():
        return {
            "status": "online",
            "service": settings.PROJECT_NAME,
            "version": settings.VERSION,
            "documentation": "/docs",
        }

    return application


app = create_application()

if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main:app", host=settings.HOST, port=settings.PORT, reload=True)
