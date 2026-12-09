<?php

#region LARAVEL AUTH IMPORTS
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\ConfirmablePasswordController;
use App\Http\Controllers\Auth\EmailVerificationNotificationController;
use App\Http\Controllers\Auth\EmailVerificationPromptController;
use App\Http\Controllers\Auth\NewPasswordController;
use App\Http\Controllers\Auth\PasswordResetLinkController;
use App\Http\Controllers\Auth\RegisteredUserController;
use App\Http\Controllers\Auth\VerifyEmailController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\Settings\PasswordController;
use App\Http\Controllers\Settings\ProfileController;
#endregion LARAVEL AUTH IMPORTS

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\EmailController;
use App\Http\Controllers\ImageController;
use App\Http\Controllers\InfoController;
use App\Http\Controllers\MailController;
use App\Http\Controllers\MilestoneController;
use App\Http\Controllers\PartnerController;
use App\Http\Controllers\PostController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\ScheduleController;
use App\Http\Controllers\ScriptController;
use App\Http\Controllers\ServiceAreaController;
use App\Http\Controllers\ServiceController;
use App\Http\Controllers\ServiceFaqController;
use App\Http\Controllers\SlideController;
use App\Http\Controllers\SocialController;

// authenticated ans verified routes
Route::middleware(['auth', 'verified'])->prefix('auth')->name('auth.')->group(function () {
    Route::get('/', [InfoController::class, 'index'])->name('home');
    Route::get('/tickets', [AuthController::class, 'tickets'])->name('tickets');
    Route::get('/manual', [AuthController::class, 'manual'])->name('manual');

    Route::resource('/infos', InfoController::class);
    Route::resource('/scripts', ScriptController::class);
    Route::resource('/images', ImageController::class);
    Route::resource('/posts', PostController::class);
    Route::resource('/slides', SlideController::class);
    Route::resource('/partners', PartnerController::class);
    Route::resource('/schedules', ScheduleController::class);
    Route::resource('/socials', SocialController::class);
    Route::resource('/services', ServiceController::class);
    Route::resource('/service-areas', ServiceAreaController::class);
    Route::resource('/projects', ProjectController::class);
    Route::resource('/milestones', MilestoneController::class);
    Route::resource('/emails', EmailController::class);
    Route::resource('/mails', MailController::class);
});

#region GENERATED FOR LARAVEL AUTH START
// guest routes
Route::middleware('guest')->name('guest.')->group(function () {
    Route::get('register', [RegisteredUserController::class, 'create'])->name('register');
    Route::post('register', [RegisteredUserController::class, 'store']);
    Route::get('login', [AuthenticatedSessionController::class, 'create'])->name('login');
    Route::post('login', [AuthenticatedSessionController::class, 'store']);
    Route::get('forgot-password', [PasswordResetLinkController::class, 'create'])->name('password.request');
    Route::post('forgot-password', [PasswordResetLinkController::class, 'store'])->name('password.email');
    Route::get('reset-password/{token}', [NewPasswordController::class, 'create'])->name('password.reset');
    Route::post('reset-password', [NewPasswordController::class, 'store'])->name('password.store');
});

// authenticated routes
Route::middleware('auth')->name('auth.')->group(function () {
    Route::get('verify-email', EmailVerificationPromptController::class)->name('verification.notice');
    Route::get('verify-email/{id}/{hash}', VerifyEmailController::class)->middleware(['signed', 'throttle:6,1'])->name('verification.verify');
    Route::post('email/verification-notification', [EmailVerificationNotificationController::class, 'store'])->middleware('throttle:6,1')->name('verification.send');
    Route::get('confirm-password', [ConfirmablePasswordController::class, 'show'])->name('password.confirm');
    Route::post('confirm-password', [ConfirmablePasswordController::class, 'store']);
    Route::post('logout', [AuthenticatedSessionController::class, 'destroy'])->name('logout');
    // settings routes
    Route::redirect('settings', 'auth/profile');
    Route::get('settings/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('settings/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('settings/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    Route::get('settings/password', [PasswordController::class, 'edit'])->name('password.edit');
    Route::put('settings/password', [PasswordController::class, 'update'])->name('password.update');
    Route::get('settings/appearance', fn() => inertia('auth/appearance'))->name('appearance');
});
#endregion GENERATED FOR LARAVEL AUTH END