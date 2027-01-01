# پیش‌نمایش API ترخینه

## عمومی (بدون توکن)

| متد | مسیر | توضیح |
|-----|------|--------|
| POST | /api/auth/send-otp | ارسال OTP - body: {phone} |
| POST | /api/auth/verify-otp | تایید OTP - body: {phone, code} → {token, user} |
| GET | /api/branches | لیست شعبه‌ها |
| GET | /api/branches/{slug} | جزئیات شعبه |
| GET | /api/branches/{slug}/dishes | غذاهای شعبه |
| GET | /api/branches/{slug}/reviews | نظرات |
| GET | /api/menu/tabs | تب‌های منو |
| GET | /api/menu/items?tab=main | آیتم‌های منو |
| GET | /api/search?q=کوفت | جستجو |

## با توکن (Authorization: Bearer TOKEN)

| متد | مسیر | توضیح |
|-----|------|--------|
| GET/PUT | /api/auth/me | پروفایل |
| POST | /api/auth/logout | خروج |
| GET/POST | /api/addresses | آدرس‌ها |
| PUT/DELETE | /api/addresses/{id} | ویرایش/حذف آدرس |
| GET/POST | /api/orders | سفارش‌ها |
| GET | /api/orders/{id} | جزئیات سفارش |
| POST | /api/orders/{id}/cancel | لغو |
| GET/POST | /api/wishlist | علاقه‌مندی |
| DELETE | /api/wishlist/{menuItemId} | حذف از wishlist |
| POST | /api/discount/apply | اعمال کد تخفیف |
| POST | /api/payment/confirm | تایید پرداخت |

## نمونه OTP (حالت debug)

```bash
curl -X POST http://127.0.0.1:8000/api/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"phone":"09121234567"}'

curl -X POST http://127.0.0.1:8000/api/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"phone":"09121234567","code":"12345"}'
```
