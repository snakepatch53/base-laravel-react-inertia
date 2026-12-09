<?php

namespace App\Http\Controllers\Common;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Response;

class UtilityController extends Controller
{
    public function get_file($any)
    {
        $path = storage_path('app/public/' . $any);

        if (! file_exists($path)) return abort(404);

        return Response::file($path);
    }

    public function set_locale(Request $request)
    {
        $locale = $request->input('locale');

        if (in_array($locale, ['es', 'en'])) session(['locale' => $locale]);

        return back();
    }
}
