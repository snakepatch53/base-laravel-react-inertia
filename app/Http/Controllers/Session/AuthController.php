<?php

namespace App\Http\Controllers\Session;

use App\Http\Controllers\Controller;
use App\Services\Common\InfoFormatService;

class AuthController extends Controller
{
    public function tickets()
    {
        [, $info1] = InfoFormatService::format(null, true);
        [, $info] = InfoFormatService::format(null);
        $info['lbsupp_api_url'] = $info1['lbsupp_api_url'] ?? null;
        $info['lbsupp_api_key'] = $info1['lbsupp_api_key'] ?? null;
        return inertia('session/tickets', compact('info'));
    }
    public function manual()
    {
        [, $info1] = InfoFormatService::format(null, true);
        [, $info] = InfoFormatService::format(null);
        $info['lbsupp_api_url'] = $info1['lbsupp_api_url'] ?? null;
        $info['lbsupp_api_key'] = $info1['lbsupp_api_key'] ?? null;
        return inertia('session/manual', compact('info'));
    }
}
