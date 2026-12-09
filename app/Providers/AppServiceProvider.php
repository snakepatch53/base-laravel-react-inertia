<?php

namespace App\Providers;

use Illuminate\Foundation\DevCommands;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        \Illuminate\Support\Facades\Schema::defaultStringLength(191);

        if (app()->runningInConsole()) {
            DevCommands::node('ziggy:watch', 'ziggy');
            DevCommands::order(['server', 'queue', 'logs', 'vite', 'ziggy']);
        }
    }
}
