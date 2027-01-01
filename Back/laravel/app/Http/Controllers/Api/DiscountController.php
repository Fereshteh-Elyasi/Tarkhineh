<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\DiscountCode;
use App\Models\Order;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DiscountController extends Controller
{
    public function apply(Request $request): JsonResponse
    {
        $code = trim((string) $request->input('code', ''));
        $subtotal = (int) $request->input('subtotal', 0);
        if ($code === '') {
            return response()->json(['valid' => false, 'amount' => 0, 'message' => 'کد تخفیف وارد نشده است']);
        }
        $row = DiscountCode::where('code', $code)
            ->where('is_active', true)
            ->where(function ($q) {
                $q->whereNull('expires_at')->orWhere('expires_at', '>=', now()->toDateString());
            })
            ->first();
        if (!$row) {
            return response()->json(['valid' => false, 'amount' => 0, 'message' => 'کد تخفیف نامعتبر است']);
        }
        $amount = $row->calculateAmount(max(0, $subtotal));
        return response()->json([
            'valid' => true,
            'amount' => $amount,
            'message' => 'کد تخفیف با موفقیت اعمال شد',
        ]);
    }

    public function confirmPayment(Request $request): JsonResponse
    {
        $orderId = (int) $request->input('orderId', $request->input('id', 0));
        $order = Order::where('id', $orderId)
            ->where('user_id', $request->user()->id)
            ->first();
        if (!$order) {
            return response()->json(['error' => 'سفارشی با این شناسه پیدا نشد'], 404);
        }
        $tracking = $order->tracking_code ?: strtoupper(substr(md5((string) $order->id . time()), 0, 10));
        $order->update([
            'payment_status' => 'paid',
            'tracking_code' => $tracking,
        ]);
        return response()->json([
            'trackingCode' => $tracking,
            'message' => 'پرداخت با موفقیت تایید شد',
        ]);
    }
}
