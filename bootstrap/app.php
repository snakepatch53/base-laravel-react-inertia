<?php

use App\Http\Middleware\HandleAppearance;
use App\Http\Middleware\HandleInertiaRequests;
use App\Http\Middleware\SetLocale;
use App\Models\Schedule;
use App\Models\Service;
use App\Models\Social;
use App\Services\Common\InfoFormatService;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__ . '/../routes/routes.php',
        commands: __DIR__ . '/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        $middleware->trustProxies(at: '*');
        $middleware->validateCsrfTokens(except: [
            'webhooks/*',
        ]);
        $middleware->encryptCookies(except: ['appearance', 'sidebar_state']);
        $middleware->web(append: [
            SetLocale::class,
            HandleAppearance::class,
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
        ]);
        $middleware->redirectGuestsTo(fn(Request $request) => route('guest.login'));
        $middleware->redirectUsersTo(fn(Request $request) => route('auth.home'));
    })
    ->withExceptions(function (Exceptions $exceptions) {
        $exceptions->respond(function (Response $response, Throwable $exception, Request $request) {
            if (!app()->environment(['local', 'testing']) && in_array($response->getStatusCode(), [500, 503, 404, 403])) {
                // if (!app()->environment(['testing']) && in_array($response->getStatusCode(), [500, 503, 404, 403])) { // para poder ver errores en produccion
                $status = $response->getStatusCode();
                [$infos, $info] = InfoFormatService::format();
                $allServices = Service::with(['sub_services', 'image'])->get();
                $parentServices = $allServices->whereNull('parent_service_id')->values();
                $socials = Social::all();
                $schedules = Schedule::all();
                return inertia('common/error', compact('status', 'info', 'socials', 'schedules', 'allServices', 'parentServices'))
                    ->toResponse($request)
                    ->setStatusCode($response->getStatusCode());
            } elseif ($response->getStatusCode() === 419) return back()->with(['message' => 'Session expired. Please try again.']);
            return $response;
        });
    })->create();
