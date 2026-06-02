<?php

use App\Http\Controllers\Api\InvoiceController;
use App\Http\Controllers\Api\PaymentController;
use App\Http\Controllers\Api\PaymentModeController;
use App\Http\Controllers\Api\ReceivedModeController;
use App\Http\Controllers\Api\ShopController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\VendorController;
use Illuminate\Support\Facades\Route;

Route::post('/login', [UserController::class, 'login']);

Route::group(['middleware' => ['auth:sanctum']], function () {

    Route::get('/user', [UserController::class, 'index']);
    Route::get('/user/{id}', [UserController::class, 'show']);
    Route::post('user', [UserController::class, 'store']);
    Route::put('/user/{id}', [UserController::class, 'update']);

    Route::post('/shop', [ShopController::class, 'store']);
    Route::get('shop', [ShopController::class, 'index']);
    Route::get('shop/all', [ShopController::class, 'getAllShops']);
    Route::get('shop/{id}', [ShopController::class, 'show']);
    Route::get('shop/getShopsByVendor/{vendorId}', [ShopController::class, 'getShopsByVendor']);
    Route::put('shop/{id}', [ShopController::class, 'update']);
    Route::put('shop/changeStatus/{id}', [ShopController::class, 'changeStatus']);
    Route::delete('shop/{id}', [ShopController::class, 'destroy']);

    Route::post('/vendor', [VendorController::class, 'store']);
    Route::get('/vendor', [VendorController::class, 'index']);
    Route::get('/vendor/type', [VendorController::class, 'getDistinctVendorTypes']);
    Route::get('/vendor/type/{type}', [VendorController::class, 'getVendorsByType']);
    Route::get('/vendor/{id}', [VendorController::class, 'show']);
    Route::put('/vendor/{id}', [VendorController::class, 'update']);
    Route::put('/vendor/changeStatus/{id}', [VendorController::class, 'changeStatus']);
    Route::delete('/vendor/{id}', [VendorController::class, 'destroy']);

    Route::post('/invoice', [InvoiceController::class, 'store']);
    Route::post('/invoice/extract', [InvoiceController::class, 'extract']);
    Route::get('/invoice', [InvoiceController::class, 'index']);
    Route::get('/invoice/{id}', [InvoiceController::class, 'show']);
    Route::get('/invoice/invoiceDownload/{filename}', [InvoiceController::class, 'invoiceDownload']);
    Route::get('/invoices/download', [InvoiceController::class, 'download']);
    Route::get('/invoice/download/{id}', [InvoiceController::class, 'downloadByID']);
    Route::put('/invoice/updateStatus/{id}', [InvoiceController::class, 'updateStatus']);
    Route::post('/invoice/{id}', [InvoiceController::class, 'update']);
    Route::delete('/invoice/{id}', [InvoiceController::class, 'destroy']);

    Route::get('/payment', [PaymentController::class, 'index']);
    Route::post('/payment', [PaymentController::class, 'store']);
    Route::get('/payment/flagged', [PaymentController::class, 'getFlaggedPayments']);
    Route::get('/payment/{id}', [PaymentController::class, 'show']);
    Route::get('/payments/{shopId}/{vendorId}', [PaymentController::class, 'getPaymentDetails']);
    Route::put('/payment/updateIsFlag/{id}', [PaymentController::class, 'updateIsFlag']);
    Route::post('/payment/{id}', [PaymentController::class, 'update']);
    Route::delete('/payment/{id}', [PaymentController::class, 'destroy']);
    Route::get('/payments/download', [PaymentController::class, 'download']);
    Route::get('/payment/download/{id}', [PaymentController::class, 'downloadByID']);

    Route::get('/receivedMode', [ReceivedModeController::class, 'index']);
    Route::post('/receivedMode', [ReceivedModeController::class, 'store']);
    Route::get('/receivedMode/{id}', [ReceivedModeController::class, 'show']);
    Route::put('/receivedMode/{id}', [ReceivedModeController::class, 'update']);
    Route::delete('/receivedMode/{id}', [ReceivedModeController::class, 'destroy']);

    Route::get('/paymentMode', [PaymentModeController::class, 'index']);
    Route::post('/paymentMode', [PaymentModeController::class, 'store']);
    Route::get('/paymentMode/{id}', [PaymentModeController::class, 'show']);
    Route::put('/paymentMode/{id}', [PaymentModeController::class, 'update']);
    Route::delete('/paymentMode/{id}', [PaymentModeController::class, 'destroy']);
});
