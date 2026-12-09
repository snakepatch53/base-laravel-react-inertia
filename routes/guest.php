<?php

use App\Http\Controllers\Common\MailController;
use App\Http\Controllers\Guest\AuthenticatedSessionController;
use App\Http\Controllers\Guest\GhlWebhookController;
use App\Http\Controllers\Guest\NewPasswordController;
use App\Http\Controllers\Guest\PasswordResetLinkController;
use App\Http\Controllers\Guest\RegisteredUserController;
use App\Http\Controllers\Guest\WebController;
use App\Http\Middleware\Web;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Rutas públicas (guest)
|--------------------------------------------------------------------------
| Sitio público, formulario de contacto público y pantallas de acceso.
| No requieren sesión iniciada.
*/

Route::post('/send-mail', [MailController::class, 'store'])->name('send-mail');
Route::post('/webhooks/ghl-form', [GhlWebhookController::class, 'formSubmission'])->name('webhooks.ghl-form');

// public routes
Route::middleware([Web::class])->controller(WebController::class)->name('web.')->group(function () {
    Route::get('/', 'home')->name('home');
    Route::get('/services', 'services')->name('services');
    Route::get('/services/{slug}', 'service')->name('service');
    Route::get('/claim-types/{slug}', 'claim_type')->name('claim-type');
    Route::get('/service-areas', 'service_areas')->name('service-areas');
    Route::get('/service-areas/{slug}', 'service_area')->name('service-area');
    Route::get('/posts', 'posts')->name('posts');
    Route::get('/post/{slug}', 'post')->name('post');
    Route::get('/gallery', 'gallery')->name('gallery');
    Route::get('/faqs', 'faqs')->name('faqs');
    Route::get('/about', 'about')->name('about');
    Route::get('/contact', 'contact')->name('contact');
    Route::get('/privacy-policy', 'privacy_policy')->name('privacy-policy');
    Route::get('/terms-and-conditions', 'terms_and_conditions')->name('terms-and-conditions');
});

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
