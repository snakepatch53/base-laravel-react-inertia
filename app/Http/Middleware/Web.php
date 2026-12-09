<?php

namespace App\Http\Middleware;

use App\Models\Script;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Symfony\Component\HttpFoundation\Response;

class Web
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $hasLocationColumn = Schema::hasColumn((new Script)->getTable(), 'location');

        if ($hasLocationColumn) {
            $headScripts = Script::where('is_active', true)
                ->where(function ($q) {
                    $q->where('location', 'head')->orWhereNull('location');
                })
                ->pluck('content')
                ->implode("\n");

            $bodyScripts = Script::where('is_active', true)
                ->where('location', 'body')
                ->pluck('content')
                ->implode("\n");
        } else {
            $headScripts = Script::where('is_active', true)->pluck('content')->implode("\n");
            $bodyScripts = '';
        }

        if (config('ghl.chat_enabled')) {
            $widgetId = config('ghl.chat_widget_id');
            $bodyScripts .= "\n<script src=\"https://widgets.leadconnectorhq.com/loader.js\" data-resources-url=\"https://widgets.leadconnectorhq.com/chat-widget/loader.js\" data-widget-id=\"{$widgetId}\"></script>";
        }

        $request->attributes->set('scripts', $headScripts);
        $request->attributes->set('body_scripts', $bodyScripts);
        return $next($request);
    }
}
