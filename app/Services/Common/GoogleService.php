<?php

namespace App\Services\Common;

use Closure;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class GoogleService
{
    public static function getReviews()
    {
        [, $info] = InfoFormatService::format(null, true);
        $google_api_key = $google_api_key ?? $info['google_place_api_key'] ?? null;
        $google_place_id = $google_place_id ?? $info['google_place_id'] ?? null;
        if (empty($google_api_key) || empty($google_place_id)) return [];
        $locale = app()->getLocale();
        try {
            $url = "https://places.googleapis.com/v1/places/{$google_place_id}?languageCode={$locale}";
            $response = Http::withHeaders(['X-Goog-Api-Key' => $google_api_key, 'X-Goog-FieldMask' => 'reviews',])->get($url);
            if ($response->successful()) return $response->json()['reviews'] ?? [];
            return [];
        } catch (\Exception $e) {
            return [];
        }
    }

    public static function verifyCaptcha($token, $ip)
    {
        [, $info] = InfoFormatService::format(null, true);

        $response = Http::asForm()->post('https://www.google.com/recaptcha/api/siteverify', [
            'secret' => $info['google_captcha_secret_key'] ?? '',
            'response' => $token,
            'remoteip' => $ip,
        ]);
        $json = $response->json();
        return $json['success'] && ($json['score'] ?? 1.0) >= 0.5;
    }

    public static function captchaRule(): Closure
    {
        return function (string $attribute, $value, Closure $fail) {
            if (empty($value)) return $fail(__('validation.required', ['attribute' => 'reCAPTCHA']));
            $isValid = self::verifyCaptcha($value, request()->ip());
            if (!$isValid) return $fail(__('La verificación de seguridad ha fallado o el token ha expirado.'));
        };
    }

    public static function search($term, bool $includeGeometry = false)
    {
        if (empty($term)) return [];
        [, $info] = InfoFormatService::format();
        try {
            $response = Http::withHeaders(['User-Agent' => $info['name'] . '/1.0 Laravel Application', 'Accept' => 'application/json',])
                ->timeout(10)->get('https://nominatim.openstreetmap.org/search', [
                    'q' => $term,
                    'format' => 'json',
                    'limit' => 10,
                    'addressdetails' => 1,
                    'accept-language' => 'en',
                    'polygon_geojson' => $includeGeometry ? 1 : 0,
                ]);
            Log::info('Search URL: ' . $response->effectiveUri());
            if ($response->successful()) {
                $results = $response->json();
                Log::info('Search results count: ' . count($results));
                return !empty($results) ? $results : [];
            }
            Log::error('Nominatim API error: ' . $response->status() . ' - ' . $response->body());
            return [];
        } catch (\Exception $e) {
            Log::error('Exception in SearchLocationService: ' . $e->getMessage());
            return [];
        }
    }
}
