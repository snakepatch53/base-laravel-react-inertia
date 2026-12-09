<?php

namespace App\Http\Controllers\Guest;

use App\Http\Controllers\Controller;
use App\Http\Requests\Guest\LoginRequest;
use App\Services\Common\InfoFormatService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Inertia\Response;

class AuthenticatedSessionController extends Controller
{
    /**
     * Show the login page.
     */
    public function create(Request $request): Response
    {
        [, $info1] = InfoFormatService::format(null, true);
        [, $info] = InfoFormatService::format(null);
        $info['lbsupp_api_url'] = $info1['lbsupp_api_url'] ?? null;
        $info['lbsupp_api_key'] = $info1['lbsupp_api_key'] ?? null;
        return inertia('guest/login', [
            'canResetPassword' => Route::has('guest.password.request'),
            'status' => $request->session()->get('status'),
            'info' => $info,
        ]);
    }

    /**
     * Handle an incoming authentication request.
     */
    public function store(LoginRequest $request): RedirectResponse
    {
        $request->authenticate();

        $request->session()->regenerate();

        return redirect()->intended(route('auth.home', absolute: false));
    }

    /**
     * Destroy an authenticated session.
     */
    public function destroy(Request $request): RedirectResponse
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/');
    }
}
