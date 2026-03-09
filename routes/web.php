<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\CustomerAddressController;
use App\Http\Controllers\CustomerCartController;
use App\Http\Controllers\HomeController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/auth', [AuthController::class, 'index'])->name('login');
Route::post('/register', [AuthController::class, 'register'])->name('register.attempt');
Route::post('/login', [AuthController::class, 'login'])->name('login.attempt');

Route::prefix('category')->group(function () {
    Route::get('/{id}', [CategoryController::class, 'showCategory'])->name('category.info');
    Route::get('/', [CategoryController::class, 'index'])->name('category.list');
    Route::get('/id-or-name/{idOrName}', [CategoryController::class, 'fetchSpecific'])->name('category.list');
});

Route::prefix('product')->group(function () {
    Route::get('/{id}', [HomeController::class, 'showProduct'])->name('product');
});

Route::middleware('auth:sanctum')->group(function () {
    Route::prefix("/me")->group(function () {
        Route::get('/', [\App\Http\Controllers\CustomerController::class, 'accountMe']);
        Route::put('/update-password', [AuthController::class, 'updatePassword']);

        Route::prefix('/addresses')->group(function () {
            Route::get('/', [CustomerAddressController::class, 'index']);
            Route::post('/', [CustomerAddressController::class, 'addAddress']);
            Route::put('/{addressId}', [CustomerAddressController::class, 'updateAddress']);
            Route::delete('/{addressId}', [CustomerAddressController::class, 'deleteAddress']);
        });

        Route::prefix('/payment-methods')->group(function () {
            Route::post('/', [\App\Http\Controllers\CustomerPaymentMethodController::class, 'store']);
            Route::put('/{methodId}', [\App\Http\Controllers\CustomerPaymentMethodController::class, 'update']);
            Route::delete('/{methodId}', [\App\Http\Controllers\CustomerPaymentMethodController::class, 'destroy']);
            Route::patch('/{methodId}/default', [\App\Http\Controllers\CustomerPaymentMethodController::class, 'setDefault']);
        });
    });

    Route::post('/logout', [AuthController::class, 'logout']);
    Route::post('/refresh', [AuthController::class, 'refresh']);

    Route::prefix('cart')->group(function () {
        Route::get('/', [CustomerCartController::class, 'index'])->name('cart');
        Route::get('/info', [CustomerCartController::class, 'fetchCart'])->name('cart.info');
        Route::post('/items', [CustomerCartController::class, 'addItem'])->name('cart.add');
        Route::put('/items/{itemId}', [CustomerCartController::class, 'updateQuantity'])->name('cart.update');
        Route::delete('/items/{itemId}', [CustomerCartController::class, 'removeItem'])->name('cart.remove');
        Route::delete('/', [CustomerCartController::class, 'clearCart'])->name('cart.clear');
        Route::post('/coupon', [CustomerCartController::class, 'validateCoupon'])->name('cart.coupon');
    });
});
