<?php

use App\Http\Controllers\Api\AddressController;
use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BranchController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\DiscountController;
use App\Http\Controllers\Api\FranchiseController;
use App\Http\Controllers\Api\MenuController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\SearchController;
use App\Http\Controllers\Api\WishlistController;
use Illuminate\Support\Facades\Route;

Route::post('/auth/send-otp', [AuthController::class, 'sendOtp']);
Route::post('/auth/verify-otp', [AuthController::class, 'verifyOtp']);

Route::get('/menu/tabs', [MenuController::class, 'tabs']);
Route::get('/menu/items', [MenuController::class, 'items']);
Route::get('/branches', [BranchController::class, 'index']);
Route::get('/branches/{slug}', [BranchController::class, 'show']);
Route::get('/branches/{slug}/dishes', [BranchController::class, 'dishes']);
Route::get('/branches/{slug}/reviews', [BranchController::class, 'reviews']);
Route::get('/search', [SearchController::class, 'index']);

Route::post('/contact', [ContactController::class, 'store']);
Route::post('/franchise', [FranchiseController::class, 'store']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::put('/auth/me', [AuthController::class, 'updateMe']);

    Route::get('/addresses', [AddressController::class, 'index']);
    Route::post('/addresses', [AddressController::class, 'store']);
    Route::put('/addresses/{id}', [AddressController::class, 'update']);
    Route::delete('/addresses/{id}', [AddressController::class, 'destroy']);

    Route::get('/orders', [OrderController::class, 'index']);
    Route::post('/orders', [OrderController::class, 'store']);
    Route::get('/orders/{id}', [OrderController::class, 'show']);
    Route::post('/orders/{id}/cancel', [OrderController::class, 'cancel']);

    Route::get('/wishlist', [WishlistController::class, 'index']);
    Route::post('/wishlist', [WishlistController::class, 'store']);
    Route::delete('/wishlist/{menuItemId}', [WishlistController::class, 'destroy']);

    Route::post('/discount/apply', [DiscountController::class, 'apply']);
    Route::post('/payment/confirm', [DiscountController::class, 'confirmPayment']);

    Route::middleware('admin')->prefix('admin')->group(function () {
        Route::get('/dashboard', [AdminController::class, 'dashboard']);
        Route::get('/orders', [AdminController::class, 'orders']);
        Route::patch('/orders/{id}/status', [AdminController::class, 'updateOrderStatus']);
        Route::get('/reviews', [AdminController::class, 'reviews']);
        Route::delete('/reviews/{id}', [AdminController::class, 'deleteReview']);
        Route::get('/messages', [AdminController::class, 'messages']);
        Route::post('/messages/{id}/read', [AdminController::class, 'markMessageRead']);
        Route::delete('/messages/{id}', [AdminController::class, 'deleteMessage']);
        Route::get('/franchise-requests', [AdminController::class, 'franchiseRequests']);
        Route::post('/franchise-requests/{id}/read', [AdminController::class, 'markFranchiseRead']);
    });
});
