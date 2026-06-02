<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\TranscriptionController;
use Illuminate\Support\Facades\Route;

Route::prefix('auth')->group(function () {
    Route::post('register', [AuthController::class, 'register']);
    Route::post('login', [AuthController::class, 'login']);
    Route::middleware('auth.token')->group(function () {
        Route::get('user', [AuthController::class, 'user']);
        Route::post('logout', [AuthController::class, 'logout']);
    });
});

Route::middleware('auth.token')->group(function () {
    Route::apiResource('transcriptions', TranscriptionController::class)->only([
        'index', 'show', 'store', 'destroy'
    ]);
});
