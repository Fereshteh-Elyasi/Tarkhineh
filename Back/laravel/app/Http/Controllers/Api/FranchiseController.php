<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\FranchiseRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class FranchiseController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $fullName = trim((string) $request->input('fullName', ''));
        $phone = trim((string) $request->input('phone', ''));
        if ($fullName === '' || $phone === '') {
            return response()->json(['error' => 'نام و شماره تماس الزامی است'], 422);
        }

        FranchiseRequest::create([
            'full_name' => $fullName,
            'phone' => $phone,
            'national_id' => $request->input('nationalId'),
            'province' => $request->input('province') ?: $request->input('state'),
            'city' => $request->input('city'),
            'address' => $request->input('fullAddress') ?: $request->input('address'),
            'building_age' => $request->input('buildingAge'),
            'area' => $request->input('area'),
            'ownership_type' => $request->input('ownershipType'),
            'facilities' => $request->input('facilities'),
            'type' => $request->input('type', 'franchise'),
        ]);

        return response()->json(['message' => 'درخواست ثبت شد'], 201);
    }
}
