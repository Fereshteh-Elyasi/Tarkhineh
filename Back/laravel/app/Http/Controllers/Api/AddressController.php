<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Address;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AddressController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $addresses = $request->user()->addresses()->orderByDesc('is_default')->orderByDesc('id')->get();
        return response()->json($addresses->map->toApiArray()->values());
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'label' => 'required|string|max:100',
            'fullAddress' => 'required|string|max:500',
            'phone' => 'nullable|string|max:20',
            'isSelf' => 'nullable|boolean',
            'recipientName' => 'nullable|string|max:150',
            'lat' => 'nullable|numeric',
            'lng' => 'nullable|numeric',
            'isDefault' => 'nullable|boolean',
        ]);
        $user = $request->user();
        if (!empty($data['isDefault'])) {
            Address::where('user_id', $user->id)->update(['is_default' => false]);
        }
        $address = Address::create([
            'user_id' => $user->id,
            'label' => $data['label'],
            'full_address' => $data['fullAddress'],
            'phone' => $data['phone'] ?? null,
            'is_self' => $data['isSelf'] ?? true,
            'recipient_name' => $data['recipientName'] ?? null,
            'lat' => $data['lat'] ?? null,
            'lng' => $data['lng'] ?? null,
            'is_default' => $data['isDefault'] ?? false,
        ]);
        return response()->json($address->toApiArray(), 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $address = Address::where('id', $id)->where('user_id', $request->user()->id)->first();
        if (!$address) {
            return response()->json(['error' => 'آدرسی با این شناسه پیدا نشد'], 404);
        }
        if ($request->boolean('isDefault')) {
            Address::where('user_id', $request->user()->id)->update(['is_default' => false]);
            $address->is_default = true;
        }
        foreach ([
            'label' => 'label', 'fullAddress' => 'full_address', 'phone' => 'phone',
            'isSelf' => 'is_self', 'recipientName' => 'recipient_name', 'lat' => 'lat', 'lng' => 'lng',
        ] as $input => $column) {
            if ($request->has($input)) {
                $address->{$column} = $request->input($input);
            }
        }
        $address->save();
        return response()->json($address->toApiArray());
    }

    public function destroy(Request $request, int $id): JsonResponse
    {
        $address = Address::where('id', $id)->where('user_id', $request->user()->id)->first();
        if (!$address) {
            return response()->json(['error' => 'آدرسی با این شناسه پیدا نشد'], 404);
        }
        $address->delete();
        return response()->json(['message' => 'آدرس حذف شد']);
    }
}
