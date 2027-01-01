<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $name = trim((string) $request->input('name', ''));
        $phone = trim((string) $request->input('phone', ''));
        $message = trim((string) $request->input('message', ''));
        $email = trim((string) $request->input('email', '')) ?: null;

        if ($name === '' || $phone === '' || $message === '') {
            return response()->json(['error' => 'نام، شماره تماس و پیام الزامی است'], 422);
        }

        ContactMessage::create([
            'name' => $name,
            'phone' => $phone,
            'email' => $email,
            'message' => $message,
        ]);

        return response()->json(['message' => 'پیام شما ثبت شد'], 201);
    }
}
