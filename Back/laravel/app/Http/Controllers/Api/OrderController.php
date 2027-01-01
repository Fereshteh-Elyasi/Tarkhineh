<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Address;
use App\Models\Branch;
use App\Models\DiscountCode;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $orders = Order::with(['branch', 'items'])
            ->where('user_id', $request->user()->id)
            ->orderByDesc('id')
            ->get();
        return response()->json($orders->map->toApiArray()->values());
    }

    public function show(Request $request, int $id): JsonResponse
    {
        $order = Order::with(['branch', 'items'])
            ->where('id', $id)
            ->where('user_id', $request->user()->id)
            ->first();
        if (!$order) {
            return response()->json(['error' => 'سفارشی با این شناسه پیدا نشد'], 404);
        }
        return response()->json($order->toApiArray());
    }

    public function store(Request $request): JsonResponse
    {
        $items = $request->input('items', []);
        if (!is_array($items) || count($items) === 0) {
            return response()->json(['error' => 'سبد خرید خالی است'], 422);
        }
        $deliveryType = $request->input('deliveryType', 'courier');
        if (!in_array($deliveryType, ['courier', 'pickup'], true)) {
            return response()->json(['error' => 'روش تحویل نامعتبر است'], 422);
        }
        $user = $request->user();
        $addressId = $request->input('addressId');
        if ($deliveryType === 'courier') {
            if (!$addressId) {
                return response()->json(['error' => 'برای ارسال توسط پیک باید یک آدرس انتخاب شود'], 422);
            }
            $owns = Address::where('id', $addressId)->where('user_id', $user->id)->exists();
            if (!$owns) {
                return response()->json(['error' => 'آدرسی با این شناسه پیدا نشد'], 404);
            }
        } else {
            $addressId = null;
        }
        $branchId = null;
        if ($slug = $request->input('branchSlug')) {
            $branchId = Branch::where('slug', $slug)->value('id');
        }
        $subtotal = 0;
        $discountTotal = 0;
        foreach ($items as $item) {
            $price = (int) ($item['price'] ?? 0);
            $qty = max(1, (int) ($item['qty'] ?? 1));
            $subtotal += $price * $qty;
            if (!empty($item['discountPercent']) && !empty($item['oldPrice'])) {
                $discountTotal += ((int) $item['oldPrice'] - $price) * $qty;
            }
        }
        $shippingCost = $deliveryType === 'pickup' ? 0 : (int) config('tarkhineh.shipping_cost', 29000);
        $discountCode = $request->input('discountCode');
        $discountCodeAmount = 0;
        if ($discountCode) {
            $row = DiscountCode::where('code', $discountCode)
                ->where('is_active', true)
                ->where(function ($q) {
                    $q->whereNull('expires_at')->orWhere('expires_at', '>=', now()->toDateString());
                })
                ->first();
            if ($row) {
                $discountCodeAmount = $row->calculateAmount($subtotal);
            }
        }
        $total = max(0, $subtotal + $shippingCost - $discountCodeAmount);
        $paymentMethod = $request->input('paymentMethod', 'online');
        if (!in_array($paymentMethod, ['online', 'cod'], true)) {
            return response()->json(['error' => 'روش پرداخت نامعتبر است'], 422);
        }
        $order = DB::transaction(function () use (
            $user, $branchId, $addressId, $deliveryType, $request,
            $subtotal, $discountTotal, $shippingCost, $discountCode,
            $discountCodeAmount, $total, $paymentMethod, $items
        ) {
            $order = Order::create([
                'user_id' => $user->id,
                'branch_id' => $branchId,
                'address_id' => $addressId,
                'delivery_type' => $deliveryType,
                'note' => $request->input('note'),
                'subtotal' => $subtotal,
                'discount_total' => max(0, $discountTotal),
                'shipping_cost' => $shippingCost,
                'discount_code' => $discountCode ?: null,
                'discount_code_amount' => $discountCodeAmount,
                'total' => $total,
                'payment_method' => $paymentMethod,
                'payment_gateway' => $request->input('paymentGateway'),
                'payment_status' => 'pending',
            ]);
            foreach ($items as $item) {
                OrderItem::create([
                    'order_id' => $order->id,
                    'menu_item_id' => $item['id'] ?? null,
                    'name' => $item['title'] ?? ($item['name'] ?? ''),
                    'price' => (int) ($item['price'] ?? 0),
                    'qty' => max(1, (int) ($item['qty'] ?? 1)),
                ]);
            }
            return $order;
        });
        $order->load(['branch', 'items']);
        return response()->json($order->toApiArray(), 201);
    }

    public function cancel(Request $request, int $id): JsonResponse
    {
        $order = Order::with(['branch', 'items'])
            ->where('id', $id)
            ->where('user_id', $request->user()->id)
            ->first();
        if (!$order) {
            return response()->json(['error' => 'سفارشی با این شناسه پیدا نشد'], 404);
        }
        if ($order->status !== 'active') {
            return response()->json(['error' => 'فقط سفارش‌های جاری قابل لغو هستند'], 422);
        }
        $order->update(['status' => 'cancelled']);
        return response()->json($order->fresh(['branch', 'items'])->toApiArray());
    }
}
