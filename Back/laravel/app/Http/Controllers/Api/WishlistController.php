<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\MenuItem;
use App\Models\Wishlist;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class WishlistController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $rows = Wishlist::with('menuItem')
            ->where('user_id', $request->user()->id)
            ->orderByDesc('id')
            ->get();
        $items = $rows
            ->filter(fn ($row) => $row->menuItem)
            ->map(fn ($row) => $row->menuItem->toApiArray())
            ->values();
        return response()->json($items);
    }

    public function store(Request $request): JsonResponse
    {
        $menuItemId = (string) $request->input('id', '');
        if ($menuItemId === '' || !MenuItem::where('id', $menuItemId)->exists()) {
            return response()->json(['error' => 'غذا یافت نشد'], 404);
        }
        Wishlist::firstOrCreate([
            'user_id' => $request->user()->id,
            'menu_item_id' => $menuItemId,
        ]);
        return response()->json(['message' => 'به علاقه‌مندی‌ها اضافه شد'], 201);
    }

    public function destroy(Request $request, string $menuItemId): JsonResponse
    {
        Wishlist::where('user_id', $request->user()->id)
            ->where('menu_item_id', $menuItemId)
            ->delete();
        return response()->json(['message' => 'از علاقه‌مندی‌ها حذف شد']);
    }
}
