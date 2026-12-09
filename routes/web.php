<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MailController;
use App\Http\Controllers\UtilityController;
use App\Http\Controllers\WebController;
use App\Http\Middleware\Web;

Route::controller(UtilityController::class)->name('web.')->group(function () {
    Route::get('/storage/{any}', 'get_file')->where('any', '.*');
    Route::get('/get-reviews', 'get_reviews')->name('get-reviews');
    Route::get('/get-captcha', 'get_captcha')->name('get-captcha');
    Route::post('/set-locale', 'set_locale')->name('set-locale');
    Route::post('/chat-message-new', 'chat_message_new')->name('chat-message.new');
    Route::post('/chat-message-delete', 'chat_message_delete')->name('chat-message.delete');
});
Route::post('/send-mail', [MailController::class, 'store'])->name('send-mail');
Route::post('/webhooks/ghl-form', [\App\Http\Controllers\GhlWebhookController::class, 'formSubmission'])->name('webhooks.ghl-form');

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
