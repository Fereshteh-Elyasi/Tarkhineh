<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Branch;
use Illuminate\Http\JsonResponse;

class BranchController extends Controller
{
    public function index(): JsonResponse
    {
        $branches = Branch::with('images')->orderBy('id')->get();
        return response()->json($branches->map->toApiArray()->values());
    }

    public function show(string $slug): JsonResponse
    {
        $branch = Branch::with('images')->where('slug', $slug)->first();
        if (!$branch) {
            return response()->json(['error' => 'شعبه‌ای با این آدرس پیدا نشد'], 404);
        }
        return response()->json($branch->toApiArray());
    }

    public function dishes(string $slug): JsonResponse
    {
        $branch = Branch::where('slug', $slug)->first();
        if (!$branch) {
            return response()->json(['error' => 'شعبه‌ای با این آدرس پیدا نشد'], 404);
        }
        $dishes = $branch->dishes()->orderBy('sort_order')->get()->groupBy('section');
        return response()->json([
            'featured' => ($dishes->get('featured') ?? collect())->map->toApiArray()->values(),
            'popular' => ($dishes->get('popular') ?? collect())->map->toApiArray()->values(),
            'nonIranian' => ($dishes->get('non_iranian') ?? collect())->map->toApiArray()->values(),
        ]);
    }

    public function reviews(string $slug): JsonResponse
    {
        $branch = Branch::where('slug', $slug)->first();
        if (!$branch) {
            return response()->json(['error' => 'شعبه‌ای با این آدرس پیدا نشد'], 404);
        }
        $reviews = $branch->reviews()->orderByDesc('id')->get();
        return response()->json($reviews->map->toApiArray()->values());
    }
}
