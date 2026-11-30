# 🛍️ فروشگاه اینترنتی ری‌اکت + FastAPI

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React 19">
  <img src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white" alt="Vite 7">
  <img src="https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white" alt="React Router 7">
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 3">
  <img src="https://img.shields.io/badge/FastAPI-Python-009688?logo=fastapi&logoColor=white" alt="FastAPI">
</p>

این پروژه یک فروشگاه اینترنتی فول‌استک با الهام از ظاهر دیجی‌کالا است که فرانت‌اند آن با **React 19 + Vite 7 + Tailwind CSS** و بک‌اند آن با **FastAPI (Python)** پیاده‌سازی شده است.

🔗 **[مشاهده‌ی دموی فرانت‌اند روی GitHub Pages](https://jamalnazari.github.io/shop-react/)**

---

## 📋 پیش‌نیازها روی لپ‌تاپ

قبل از کلون کردن پروژه مطمئن شوید دو ابزار زیر روی سیستم شما (ویندوز، مک یا لینوکس) نصب باشند:

1. **Node.js** نسخه `18` یا جدیدتر (پیشنهادی: نسخه LTS یا 20/22) — [دانلود Node.js](https://nodejs.org/)
2. **Python** نسخه `3.9` یا جدیدتر — [دانلود Python](https://www.python.org/downloads/)
   - 💡 **نکته مهم در ویندوز:** هنگام نصب پایتون حتماً تیک گزینه‌ی **`Add Python to PATH`** را فعال کنید.
3. **Git** برای دریافت مخزن — [دانلود Git](https://git-scm.com/)

---

## 🚀 راه‌اندازی سریع (تک‌دستوری — پیشنهادی)

اسکریپت‌های ریشه پروژه به‌صورت کراس‌پلتفرم (ویندوز، مک و لینوکس) نوشته شده‌اند و نصب پکیج‌ها، ساخت محیط مجازی پایتون (`server/.venv`) و اجرای هم‌زمان فرانت‌اند و بک‌اند را خودکار انجام می‌دهند:

```bash
# ۱. کلون کردن پروژه
git clone https://github.com/jamalnazari/shop-react.git
cd shop-react

# ۲. نصب خودکار وابستگی‌های فرانت‌اند، ساخت .venv و نصب پکیج‌های FastAPI
npm run setup

# ۳. اجرای هم‌زمان بک‌اند (پورت 3001) و فرانت‌اند (پورت 5173)
npm run dev
```

پس از اجرا، مرورگر خود را باز کنید:
- 🌐 **فروشگاه:** [http://localhost:5173/shop-react/](http://localhost:5173/shop-react/)
- 📘 **مستندات تعاملی API (Swagger):** [http://localhost:3001/docs](http://localhost:3001/docs)

---

## 🖥️ اجرای جداگانه در دو ترمینال (روش دستی)

اگر ترجیح می‌دهید بک‌اند و فرانت‌اند را در دو ترمینال مجزا اجرا کنید:

### ترمینال ۱ — اجرای سرور FastAPI

```bash
cd server
npm start
```

> دستور `npm start` در پوشه‌ی `server` به‌طور خودکار در صورت نبودن `.venv` آن را می‌سازد، پکیج‌های `requirements.txt` را نصب می‌کند و سرور را روی پورت `3001` اجرا می‌نماید.
>
> اگر بخواهید مستقیماً با دستورات پایتون اجرا کنید:
> - **ویندوز (PowerShell / CMD):**
>   ```powershell
>   cd server
>   python -m venv .venv
>   .venv\Scripts\activate
>   pip install -r requirements.txt
>   python main.py
>   ```
> - **مک / لینوکس:**
>   ```bash
>   cd server
>   python3 -m venv .venv
>   source .venv/bin/activate
>   pip install -r requirements.txt
>   python main.py
>   ```

### ترمینال ۲ — اجرای کلاینت React

```bash
cd client
npm install
npm run dev
```

---

## 📜 دستورات موجود در ریشه پروژه

<div dir="rtl">

| دستور | کاربرد |
|---|---|
| `npm run setup` | نصب کامل پکیج‌های `client`، ساخت فایل‌های `.env` و ساخت محیط مجازی پایتون `server/.venv` |
| `npm run dev` | اجرای هم‌زمان سرور FastAPI و فرانت‌اند Vite در یک ترمینال |
| `npm run dev:server` | اجرای مستقل سرور بک‌اند روی پورت `3001` |
| `npm run dev:client` | اجرای مستقل فرانت‌اند روی پورت `5173` |
| `npm run build` | ساخت نسخه‌ی نهایی (Production) فرانت‌اند در `client/dist` |
| `npm run preview` | پیش‌نمایش نسخه‌ی ساخته‌شده‌ی فرانت‌اند روی پورت `4173` |
| `npm run lint` | بررسی کیفیت کدهای فرانت‌اند با ESLint |
| `npm run deploy` | ساخت و انتشار فرانت‌اند روی شاخه‌ی `gh-pages` |

</div>

---

## ✨ امکانات پروژه

- **صفحه‌ی اصلی:** بنر اسلایدر بی‌نهایت با پشتیبانی لمسی (Swipe)، اسلایدر پیشنهاد شگفت‌انگیز با تخفیف، دسته‌بندی‌ها و گرید محصولات
- **صفحه‌ی جزئیات محصول:** گالری تصویر، انتخاب رنگ، تب‌های معرفی/مشخصات/دیدگاه‌ها و افزودن به سبد خرید
- **سبد خرید:** مدیریت کالاها، ذخیره‌سازی ماندگار در `localStorage`، محاسبه‌ی جمع کل و ثبت سفارش
- **ورود و ثبت‌نام:** اعتبارسنجی شماره موبایل یا ایمیل و ثبت خودکار کاربران موبایلی در بک‌اند
- **پنل مدیریت (ادمین):** داشبورد آماری، جستجو، فیلتر و مرتب‌سازی کالاها، افزودن/حذف محصول و مشاهده‌ی لیست کاربران (`/shop-react/admin/products`)
- **بک‌اند ماژولار FastAPI:** معماری لایه‌بندی‌شده (`routers`, `services`, `models`, `database`) با اعتبارسنجی Pydantic، قفل همزمانی Thread-safe روی `db.json` و مستندات خودکار Swagger

---

## 🗺️ مسیرهای فرانت‌اند

<div dir="rtl">

| مسیر | صفحه | دسترسی |
|---|---|---|
| <code dir="ltr">/shop-react/</code> | صفحه‌ی اصلی فروشگاه | عمومی |
| <code dir="ltr">/shop-react/categories</code> | فهرست دسته‌بندی‌ها | عمومی |
| <code dir="ltr">/shop-react/category/:slug</code> | محصولات یک دسته‌بندی (`mobile`, `laptop`, `poushak`, `super`, `cleener`) | عمومی |
| <code dir="ltr">/shop-react/product/:id</code> | جزئیات محصول | عمومی |
| <code dir="ltr">/shop-react/cart</code> | سبد خرید | عمومی |
| <code dir="ltr">/shop-react/login</code> | ورود / ثبت‌نام | عمومی |
| <code dir="ltr">/shop-react/admin/products</code> | پنل مدیریت محصولات و انبار | نیاز به ورود |
| <code dir="ltr">/shop-react/admin/users</code> | پنل مدیریت کاربران | نیاز به ورود |

</div>

---

## 🔌 اندپوینت‌های سرور (FastAPI)

<div dir="rtl">

| متد | مسیر | کاربرد |
|---|---|---|
| `GET` | <code dir="ltr">/</code> | بررسی وضعیت سلامت سرور |
| `GET` | <code dir="ltr">/products</code> | دریافت همه‌ی محصولات (با پشتیبانی از `?category=...` و `?search=...`) |
| `GET` | <code dir="ltr">/products/{id}</code> | دریافت جزئیات یک محصول |
| `POST` | <code dir="ltr">/products</code> | افزودن محصول جدید |
| `PUT` | <code dir="ltr">/products/{id}</code> | ویرایش محصول |
| `DELETE` | <code dir="ltr">/products/{id}</code> | حذف محصول |
| `GET` | <code dir="ltr">/users</code> | دریافت فهرست کاربران |
| `GET` | <code dir="ltr">/users/{id}</code> | دریافت اطلاعات یک کاربر |
| `POST` | <code dir="ltr">/users</code> | ثبت یا دریافت کاربر با شماره موبایل |

</div>

---

## 📁 ساختار پوشه‌ها

```text
shop-react/
├── client/                    # فرانت‌اند React 19 + Vite 7
│   ├── public/                # لوگوی سایت، بنرهای اسلایدر و تصاویر دسته‌ها
│   ├── src/
│   │   ├── api/               # کلاینت Axios و سرویس‌های ارتباط با بک‌اند
│   │   ├── app/               # لایوت اصلی، هدر، فوتر، روتینگ و Providerها
│   │   ├── constants/         # ثابت‌های مسیرها (ROUTES)
│   │   ├── context/           # مدیریت وضعیت Auth، Products و Cart
│   │   ├── features/          # ماژول‌های امکانات (home, products, cart, admin, auth, dasteha)
│   │   ├── hooks/             # هوک‌های سفارشی
│   │   ├── shared/            # کامپوننت‌های مشترک، لودینگ و فونت وزیرمتن
│   │   └── utils/             # توابع کمکی فرمت قیمت، تخفیف و سبد خرید
│   ├── .env.example           # نمونه متغیرهای محیطی فرانت‌اند
│   ├── eslint.config.js       # تنظیمات ESLint 9
│   └── vite.config.js         # تنظیمات Vite و پروکسی خودکار /api
├── server/                    # بک‌اند FastAPI (پایتون)
│   ├── app/
│   │   ├── models/            # مدل‌ها و اسکیمای Pydantic
│   │   ├── routers/           # روت‌های محصولات و کاربران
│   │   ├── services/          # منطق تجاری (CRUD)
│   │   ├── config.py          # تنظیمات سرور و CORS
│   │   └── database.py        # مدیریت فایل db.json با Thread Lock
│   ├── images/                # تصاویر استاتیک کالاها به تفکیک دسته
│   ├── db.json                # بانک اطلاعاتی محصولات و کاربران
│   ├── main.py                # نقطه ورود FastAPI
│   ├── run.mjs                # اسکریپت کراس‌پلتفرم ساخت .venv و اجرای سرور
│   └── requirements.txt       # وابستگی‌های پایتون
├── scripts/
│   ├── setup.mjs              # اسکریپت نصب یکپارچه کل پروژه
│   └── dev.mjs                # اجرای هم‌زمان بک‌اند و فرانت‌اند
└── package.json               # اسکریپت‌های مدیریتی ریشه پروژه
```

---

## ⚙️ متغیرهای محیطی (اختیاری)

هنگام اجرای `npm run setup` فایل‌های `client/.env` و `server/.env` به‌صورت خودکار از روی فایل‌های `.env.example` ساخته می‌شوند.

- در حالت توسعه (`npm run dev`)، درخواست‌های فرانت‌اند از مسیر `/api` به‌طور خودکار توسط پروکسی Vite به `http://127.0.0.1:3001` هدایت می‌شوند تا هیچ خطای CORS یا مشکلی در شبکه‌ی محلی رخ ندهد.
- اگر سرور بک‌اند را روی آدرس دیگری مستقر کردید، متغیر `VITE_API_URL` را در `client/.env` تنظیم نمایید.

---

## 👤 سازنده

طراحی و توسعه: [Jamal Nazari](https://github.com/jamalnazari)

---

> این پروژه صرفاً جنبه آموزشی و نمونه‌کار دارد و هیچ ارتباطی با مجموعه دیجی‌کالا ندارد.
