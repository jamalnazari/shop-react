# بک‌اند فروشگاه با FastAPI 🚀

این سرویس بک‌اند با فریم‌ورک سریع و مدرن **FastAPI** پیاده‌سازی شده است.

## ویژگی‌ها
- معماری ماژولار (`routers`، `services`، `models`، `database`)
- اعتبارسنجی خودکار ورودی‌ها و خروجی‌ها با **Pydantic v2**
- پشتیبانی کامل از **CORS** برای ارتباط با فرانت‌اند React
- ماندگاری داده‌ها در فایل `db.json` با قفل همزمانی (`threading.Lock`)
- سرویس‌دهی خودکار تصاویر از پوشه `images` و زیرپوشه‌های دسته‌بندی (`laptop/`، `mobile/`، `poushak/`، `super/`، `cleener/`)
- مستندات خودکار و تعاملی Swagger و Redoc

---

## نحوه اجرا

### روش پیشنهادی (کراس‌پلتفرم در ویندوز، مک و لینوکس):
```bash
cd server
npm start
```
این دستور به‌طور خودکار در صورت نبودن محیط مجازی `.venv` آن را می‌سازد، پکیج‌های `requirements.txt` را نصب می‌کند و سرور را با `uvicorn` روی پورت **3001** بالا می‌آورد.

### روش دستی با پایتون:
```bash
cd server
python -m venv .venv
# در ویندوز: .venv\Scripts\activate
# در مک/لینوکس: source .venv/bin/activate
pip install -r requirements.txt
python main.py
```

---

## مستندات API (Swagger UI)
پس از اجرای سرور:
- **Swagger UI:** [http://localhost:3001/docs](http://localhost:3001/docs)
- **Redoc:** [http://localhost:3001/redoc](http://localhost:3001/redoc)
