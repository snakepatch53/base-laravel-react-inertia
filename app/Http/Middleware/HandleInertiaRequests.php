<?php

namespace App\Http\Middleware;

use App\Helpers\PolicyMap;
use App\Models\ChatMessage;
use App\Services\Common\InfoFormatService;
use Illuminate\Foundation\Inspiring;
use Illuminate\Http\Request;
use Inertia\Middleware;
use Tighten\Ziggy\Ziggy;
use \Illuminate\Support\Str;
use Illuminate\Support\Facades\View;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        [$message, $author] = str(Inspiring::quotes()->random())->explode('-');

        [$infos, $info] = InfoFormatService::format();
        View::share('info', $info);

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'quote' => ['message' => trim($message), 'author' => trim($author)],
            'auth' => [
                'user' => $request->user(),
            ],
            'ziggy' => fn(): array => [
                ...(new Ziggy)->toArray(),
                'location' => $request->url(),
            ],
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
            'permissions' => PolicyMap::permissions(),
            'locale' => fn() => app()->getLocale(),
            'info' => $info,
            'guest' => $this->getGuest(),
            'flash' => [
                'success' => fn (): ?string => $request->session()->get('success'),
                'error' => fn (): ?string => $request->session()->get('error'),
            ],
            'ghl' => [
                'form_enabled' => config('ghl.form_enabled'),
                'chat_enabled' => config('ghl.chat_enabled'),
                'reviews_enabled' => config('ghl.reviews_enabled'),
                'form_embed_url' => config('ghl.form_embed_url'),
                'form_embed_script' => config('ghl.form_embed_script'),
                'form_id' => config('ghl.form_id'),
                'form_height' => config('ghl.form_height'),
                'reviews_widget_url' => config('ghl.reviews_widget_url'),
                'reviews_script_url' => config('ghl.reviews_script_url'),
            ],
        ];
    }

    public function getGuest()
    {
        $guest = session('guest');
        if (!$guest) {
            $guest['session_id'] = (string) Str::uuid();
            session(['guest' => $guest]);
        }
        $historyChats = ChatMessage::where('session_id', $guest['session_id'])->orderBy('id')->get();
        return [
            'historyChats' => $historyChats,
            'session_id' => $guest['session_id'],
            'isAvailable' => true,
        ];
    }
}
