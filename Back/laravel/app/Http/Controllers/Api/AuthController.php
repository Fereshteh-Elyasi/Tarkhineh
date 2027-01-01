<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\OtpCode;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class AuthController extends Controller
{
    public function sendOtp(Request $request): JsonResponse
    {
        $phone = trim((string) $request->input('phone', ''));
        if (!preg_match('/^0\d{10}$/', $phone)) {
            return response()->json(['error' => 'شماره موبایل معتبر نیست'], 422);
        }
        $code = (string) random_int(10000, 99999);
        OtpCode::create([
            'phone' => $phone,
            'code' => $code,
            'expires_at' => now()->addMinutes((int) config('tarkhineh.otp_ttl', 5)),
            'is_used' => false,
        ]);
        Log::info("OTP for {$phone}: {$code}");
        $payload = ['message' => 'کد تایید ارسال شد'];
        if (config('app.debug')) {
            $payload['debug_code'] = $code;
        }
        return response()->json($payload);
    }

    public function verifyOtp(Request $request): JsonResponse
    {
        $phone = trim((string) $request->input('phone', ''));
        $code = trim((string) $request->input('code', ''));
        if (!$phone || !$code) {
            return response()->json(['error' => 'شماره موبایل و کد تایید الزامی است'], 422);
        }
        $otp = OtpCode::where('phone', $phone)->where('code', $code)->where('is_used', false)
            ->where('expires_at', '>', now())->orderByDesc('id')->first();
        if (!$otp) {
            return response()->json(['error' => 'کد تایید نامعتبر یا منقضی شده است'], 401);
        }
        $otp->update(['is_used' => true]);
        $user = User::firstOrCreate(['phone' => $phone]);
        $token = $user->createToken('api')->plainTextToken;
        return response()->json(['token' => $token, 'user' => $user->toApiArray()]);
    }

    public function logout(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'خروج با موفقیت انجام شد']);
    }

    public function me(Request $request): JsonResponse
    {
        return response()->json(['user' => $request->user()->toApiArray()]);
    }

    public function updateMe(Request $request): JsonResponse
    {
        $user = $request->user();
        $email = $request->input('email', $user->email);
        if ($email && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return response()->json(['error' => 'ایمیل معتبر نیست'], 422);
        }
        $user->update([
            'full_name' => $request->input('fullName', $user->full_name) ?: null,
            'display_name' => $request->input('displayName', $user->display_name) ?: null,
            'email' => $email ?: null,
            'birth_date' => $request->input('birthDate', $user->birth_date) ?: null,
        ]);
        return response()->json(['user' => $user->fresh()->toApiArray()]);
    }
}
