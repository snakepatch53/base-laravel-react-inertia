<?php

namespace App\Helpers;

use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\View;
use Illuminate\Support\Str;

class GeneralHelpers
{
    public static function seo(string $view, array $data = []): array
    {
        $seoView = View::make($view, $data);
        return [
            'seo_html' => $seoView->render(),
            'seo_tags' => $seoView->render()['seo_tags'] ?? ''
        ];
    }
}
