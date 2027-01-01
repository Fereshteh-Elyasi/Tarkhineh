<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use App\Models\FranchiseRequest;
use App\Models\Order;
use App\Models\Review;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function dashboard(): JsonResponse
    {
        return response()->json([
            'stats' => [
                'ordersTotal' => Order::count(),
                'ordersActive' => Order::where('status', 'active')->count(),
                'ordersDelivered' => Order::where('status', 'delivered')->count(),
                'reviews' => Review::count(),
                'messages' => ContactMessage::count(),
                'messagesUnread' => ContactMessage::where('is_read', false)->count(),
                'franchise' => FranchiseRequest::count(),
                'franchiseUnread' => FranchiseRequest::where('is_read', false)->count(),
                'users' => User::count(),
            ],
        ]);
    }

    public function orders(Request $request): JsonResponse
    {
        $q = Order::with(['user', 'branch', 'items'])->orderByDesc('id');
        if ($status = $request->query('status')) {
            $q->where('status', $status);
        }
        $orders = $q->limit(100)->get()->map(fn (Order $o) => [
            'id' => $o->id,
            'status' => $o->status,
            'total' => $o->total,
            'paymentStatus' => $o->payment_status,
            'paymentMethod' => $o->payment_method,
            'deliveryType' => $o->delivery_type,
            'trackingCode' => $o->tracking_code,
            'createdAt' => $o->created_at ? (string) $o->created_at : null,
            'user' => $o->user ? [
                'id' => $o->user->id,
                'phone' => $o->user->phone,
                'fullName' => $o->user->full_name,
            ] : null,
            'branch' => $o->branch ? [
                'id' => $o->branch->id,
                'name' => $o->branch->name,
                'slug' => $o->branch->slug,
            ] : null,
            'items' => $o->items->map(fn ($i) => [
                'name' => $i->name,
                'price' => $i->price,
                'qty' => $i->qty,
            ]),
        ]);

        return response()->json(['orders' => $orders]);
    }

    public function updateOrderStatus(Request $request, int $id): JsonResponse
    {
        $order = Order::find($id);
        if (!$order) {
            return response()->json(['error' => 'سفارش یافت نشد'], 404);
        }
        $status = $request->input('status');
        if (!in_array($status, ['active', 'delivered', 'cancelled'], true)) {
            return response()->json(['error' => 'وضعیت نامعتبر است'], 422);
        }
        $order->update(['status' => $status]);
        return response()->json(['message' => 'وضعیت به‌روز شد', 'order' => ['id' => $order->id, 'status' => $order->status]]);
    }

    public function reviews(): JsonResponse
    {
        $reviews = Review::with('branch')->orderByDesc('id')->limit(200)->get()->map(fn (Review $r) => [
            'id' => $r->id,
            'name' => $r->name,
            'text' => $r->text,
            'rating' => $r->rating,
            'reviewDate' => $r->review_date,
            'branch' => $r->branch ? [
                'id' => $r->branch->id,
                'name' => $r->branch->name,
                'slug' => $r->branch->slug,
            ] : null,
        ]);
        return response()->json(['reviews' => $reviews]);
    }

    public function deleteReview(int $id): JsonResponse
    {
        $r = Review::find($id);
        if (!$r) {
            return response()->json(['error' => 'نظر یافت نشد'], 404);
        }
        $r->delete();
        return response()->json(['message' => 'نظر حذف شد']);
    }

    public function messages(): JsonResponse
    {
        $items = ContactMessage::orderByDesc('id')->limit(200)->get()->map(fn (ContactMessage $m) => [
            'id' => $m->id,
            'name' => $m->name,
            'phone' => $m->phone,
            'email' => $m->email,
            'message' => $m->message,
            'isRead' => $m->is_read,
            'createdAt' => $m->created_at?->toIso8601String(),
        ]);
        return response()->json(['messages' => $items]);
    }

    public function markMessageRead(int $id): JsonResponse
    {
        $m = ContactMessage::find($id);
        if (!$m) {
            return response()->json(['error' => 'پیام یافت نشد'], 404);
        }
        $m->update(['is_read' => true]);
        return response()->json(['message' => 'خوانده شد']);
    }

    public function deleteMessage(int $id): JsonResponse
    {
        $m = ContactMessage::find($id);
        if (!$m) {
            return response()->json(['error' => 'پیام یافت نشد'], 404);
        }
        $m->delete();
        return response()->json(['message' => 'حذف شد']);
    }

    public function franchiseRequests(): JsonResponse
    {
        $items = FranchiseRequest::orderByDesc('id')->limit(200)->get()->map(fn (FranchiseRequest $f) => [
            'id' => $f->id,
            'fullName' => $f->full_name,
            'phone' => $f->phone,
            'nationalId' => $f->national_id,
            'province' => $f->province,
            'city' => $f->city,
            'address' => $f->address,
            'buildingAge' => $f->building_age,
            'area' => $f->area,
            'ownershipType' => $f->ownership_type,
            'facilities' => $f->facilities,
            'type' => $f->type,
            'isRead' => $f->is_read,
            'createdAt' => $f->created_at?->toIso8601String(),
        ]);
        return response()->json(['requests' => $items]);
    }

    public function markFranchiseRead(int $id): JsonResponse
    {
        $f = FranchiseRequest::find($id);
        if (!$f) {
            return response()->json(['error' => 'درخواست یافت نشد'], 404);
        }
        $f->update(['is_read' => true]);
        return response()->json(['message' => 'خوانده شد']);
    }
}
