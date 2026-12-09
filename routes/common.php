<?php

use App\Http\Controllers\Common\UtilityController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Rutas compartidas (common)
|--------------------------------------------------------------------------
| Las usan tanto el sitio público como el panel: almacenamiento e idioma.
*/

Route::controller(UtilityController::class)->name('web.')->group(function () {
    Route::get('/storage/{any}', 'get_file')->where('any', '.*');
    Route::post('/set-locale', 'set_locale')->name('set-locale');
});
