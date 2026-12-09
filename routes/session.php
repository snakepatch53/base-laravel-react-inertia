<?php

use App\Http\Controllers\Common\MailController;
use App\Http\Controllers\Guest\AuthenticatedSessionController;
use App\Http\Controllers\Session\AuthController;
use App\Http\Controllers\Session\ConfirmablePasswordController;
use App\Http\Controllers\Session\EmailController;
use App\Http\Controllers\Session\EmailVerificationNotificationController;
use App\Http\Controllers\Session\EmailVerificationPromptController;
use App\Http\Controllers\Session\ImageController;
use App\Http\Controllers\Session\InfoController;
use App\Http\Controllers\Session\MilestoneController;
use App\Http\Controllers\Session\PartnerController;
use App\Http\Controllers\Session\PasswordController;
use App\Http\Controllers\Session\PostController;
use App\Http\Controllers\Session\ProfileController;
use App\Http\Controllers\Session\ProjectController;
use App\Http\Controllers\Session\ScheduleController;
use App\Http\Controllers\Session\ScriptController;
use App\Http\Controllers\Session\ServiceAreaController;
use App\Http\Controllers\Session\ServiceController;
use App\Http\Controllers\Session\SlideController;
use App\Http\Controllers\Session\SocialController;
use App\Http\Controllers\Session\VerifyEmailController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Rutas del panel (session)
|--------------------------------------------------------------------------
| Todo lo que requiere una sesión iniciada.
*/

// authenticated and verified routes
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
    Route::get('settings/appearance', fn() => inertia('session/appearance'))->name('appearance');
});
