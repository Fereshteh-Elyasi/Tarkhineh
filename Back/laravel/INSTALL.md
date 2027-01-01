# بک‌اند Laravel ترخینه

## این چیست؟

بک‌اند API پروژه **ترخینه** با **Laravel** و احراز هویت **Sanctum**.

جایگزین بک‌اند PHP خام قبلی (`Back/tarkhineh-Back`) است. مسیرهای API همان‌هایی هستند که فرانت React صدا می‌زند.

### قابلیت‌ها
- ورود با موبایل + OTP و توکن Bearer
- شعبه‌ها، منو، جستجو
- آدرس، سفارش، علاقه‌مندی، کد تخفیف، تایید پرداخت

## نصب

```bash
# 1) ساخت پروژه Laravel (اگر اسکلتون کامل ندارید)
composer create-project laravel/laravel Back/laravel-tmp
# فایل‌های این پوشه (app, routes, database/migrations, config/tarkhineh.php, bootstrap/app.php) را روی پروژه کپی کنید

# یا داخل همین پوشه:
cd Back/laravel
composer install   # اگر composer.json کامل و vendor نیست، از create-project استفاده کنید
composer require laravel/sanctum

cp .env.example .env
php artisan key:generate
# DB_* را در .env تنظیم کنید
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
php artisan migrate
php artisan serve
```

فرانت: در `.env` فرانت بگذارید:
`VITE_API_BASE_URL=http://127.0.0.1:8000/api`

## احراز هویت
1. `POST /api/auth/send-otp` با `{phone}`
2. `POST /api/auth/verify-otp` با `{phone, code}` → `{token, user}`
3. درخواست‌های بعدی: هدر `Authorization: Bearer <token>`

در حالت debug کد OTP در لاگ چاپ می‌شود.
