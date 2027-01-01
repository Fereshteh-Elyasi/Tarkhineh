<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\MenuItem;
use App\Models\MenuTab;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MenuController extends Controller
{
    public function tabs(): JsonResponse
    {
        $tabs = MenuTab::orderBy('sort_order')->get();
        return response()->json($tabs->map->toApiArray()->values());
    }

    public function items(Request $request): JsonResponse
    {
        $tab = $request->query('tab', 'main');
        $items = MenuItem::where('tab_id', $tab)->orderBy('id')->get();
        return response()->json($items->map->toApiArray()->values());
    }
}
