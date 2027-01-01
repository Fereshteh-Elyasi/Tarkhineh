# راه‌اندازی بک‌اند Laravel ترخینه

## روش سریع

```bash
# 1. پروژه Laravel بساز
composer create-project laravel/laravel tarkhineh-api
cd tarkhineh-api

# 2. فایل‌های این پکیج را کپی کن (از پوشه Back/laravel)
cp -r path/to/Back/laravel/app/Models/* app/Models/
mkdir -p app/Http/Controllers/Api
cp -r path/to/Back/laravel/app/Http/Controllers/Api/* app/Http/Controllers/Api/
cp path/to/Back/laravel/routes/api.php routes/api.php
cp path/to/Back/laravel/database/migrations/*.php database/migrations/
cp path/to/Back/laravel/config/tarkhineh.php config/
cp path/to/Back/laravel/bootstrap/app.php bootstrap/app.php

# 3. Sanctum
composer require laravel/sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"

# 4. .env
cp .env.example .env
php artisan key:generate
# DB_DATABASE=tarkhineh را تنظیم کن

# 5. migrate و اجرا
php artisan migrate
php artisan serve
```

API: http://127.0.0.1:8000/api

فرانت: VITE_API_BASE_URL=http://127.0.0.1:8000/api
