<?php

use App\Http\Controllers\Guest\AuthenticatedSessionController;
use App\Http\Controllers\Session\ConfirmablePasswordController;
use App\Http\Controllers\Session\DashboardController;
use App\Http\Controllers\Session\EmailVerificationNotificationController;
use App\Http\Controllers\Session\EmailVerificationPromptController;
use App\Http\Controllers\Session\ImageController;
use App\Http\Controllers\Session\InfoController;
use App\Http\Controllers\Session\LeadController;
use App\Http\Controllers\Session\PasswordController;
use App\Http\Controllers\Session\PostController;
use App\Http\Controllers\Session\ProfileController;
use App\Http\Controllers\Session\UserController;
use App\Http\Controllers\Session\VerifyEmailController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Rutas del panel (session)
|--------------------------------------------------------------------------
| Todo lo que requiere una sesión iniciada.
*/

Route::middleware(['auth', 'verified'])->prefix('auth')->name('auth.')->group(function () {
    Route::get('/', DashboardController::class)->name('home');
    Route::get('/components', [DashboardController::class, 'components'])->name('components');

    Route::resource('/posts', PostController::class)->except(['create', 'show', 'edit']);
    Route::resource('/images', ImageController::class)->only(['index', 'store', 'update', 'destroy']);
    Route::resource('/leads', LeadController::class)->only(['index', 'destroy']);
    Route::resource('/users', UserController::class)->except(['create', 'show', 'edit']);

    Route::get('/infos', [InfoController::class, 'index'])->name('infos.index');
    Route::put('/infos', [InfoController::class, 'update'])->name('infos.update');
});

Route::middleware('auth')->name('auth.')->group(function () {
    Route::get('verify-email', EmailVerificationPromptController::class)->name('verification.notice');
    Route::get('verify-email/{id}/{hash}', VerifyEmailController::class)->middleware(['signed', 'throttle:6,1'])->name('verification.verify');
    Route::post('email/verification-notification', [EmailVerificationNotificationController::class, 'store'])->middleware('throttle:6,1')->name('verification.send');
    Route::get('confirm-password', [ConfirmablePasswordController::class, 'show'])->name('password.confirm');
    Route::post('confirm-password', [ConfirmablePasswordController::class, 'store']);
    Route::post('logout', [AuthenticatedSessionController::class, 'destroy'])->name('logout');

    Route::redirect('settings', 'settings/profile');
    Route::get('settings/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('settings/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('settings/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    Route::get('settings/password', [PasswordController::class, 'edit'])->name('password.edit');
    Route::put('settings/password', [PasswordController::class, 'update'])->name('password.update');
    Route::get('settings/appearance', fn () => inertia('session/appearance'))->name('appearance');
});
