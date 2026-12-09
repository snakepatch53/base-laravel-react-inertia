<?php

namespace Database\Seeders;

use App\Models\Script;
use Illuminate\Database\Seeder;

class ScriptSeeder extends Seeder
{
    public function run(): void
    {
        Script::insert(
            [
                [
                    'name' => 'GHL Chat Widget (referencia)',
                    'content' => '<script src="https://widgets.leadconnectorhq.com/loader.js" data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js" data-widget-id="6a2ae8c536eae7a61ca827cc"></script>',
                    'location' => 'body',
                    'is_active' => false,
                ],
                [
                    'name' => 'Google Tag Manager',
                    'content' => '<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-PTSZ6K62" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>',
                    'location' => 'body',
                    'is_active' => false,
                ]
            ]
        );
    }
}
