<?php

use App\Http\Controllers\Common\UtilityController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Rutas compartidas (common)
|--------------------------------------------------------------------------
| Las usan tanto el sitio público como el panel: almacenamiento, idioma,
| reseñas, captcha y chat.
*/

Route::controller(UtilityController::class)->name('web.')->group(function () {
    Route::get('/storage/{any}', 'get_file')->where('any', '.*');
    Route::get('/get-reviews', 'get_reviews')->name('get-reviews');
    Route::get('/get-captcha', 'get_captcha')->name('get-captcha');
    Route::post('/set-locale', 'set_locale')->name('set-locale');
    Route::post('/chat-message-new', 'chat_message_new')->name('chat-message.new');
    Route::post('/chat-message-delete', 'chat_message_delete')->name('chat-message.delete');
});
