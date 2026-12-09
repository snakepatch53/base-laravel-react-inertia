<?php

namespace App\Services\Common;

use App\Models\Captcha;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Closure;

class CaptchaService
{
    public static function rule(): Closure
    {
        return function (string $attribute, $value, Closure $fail) {
            $captchaId = request()->input('captcha_id', null);
            if (!$captchaId) return $fail(__('validation.required', ['attribute' => 'captcha id']));
            $captcha = Captcha::find($captchaId);
            if (!$captcha) return $fail(__('Captcha no es válido'));
            if ($captcha->expires_at < now() || !Hash::check($value, $captcha->hash)) {
                $captcha->delete();
                return $fail(__('Captcha incorrecto'));
            }
            $captcha->delete();
        };
    }

    public static function get_captcha()
    {
        $ttlMinutes = 5; // minutos de vida
        $expiresAt = now()->addMinutes($ttlMinutes);
        $captcha = app('captcha')->create('simple', true);
        Captcha::where('expires_at', '<', now())->delete();
        $newCaptcha = Captcha::create(['expires_at' => $expiresAt, 'hash' => $captcha['key'], 'img' => $captcha['img']]);
        return response()->json($newCaptcha);
    }
}
