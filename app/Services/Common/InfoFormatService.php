<?php

namespace App\Services\Common;

use App\Enums\InfoAccessEnum;
use App\Models\Info;

class InfoFormatService
{
    private static $infos = null;

    public static function format($infos = null, $withCredentials = false)
    {
        if (! is_null($infos)) return self::prepare($infos, $withCredentials);
        if (isset(self::$infos)) return self::prepare(self::$infos, $withCredentials);

        return self::prepare(Info::all(), $withCredentials);
    }

    private static function prepare($infos, $withCredentials = false)
    {
        $visible = $withCredentials
            ? $infos
            : $infos->filter(fn (Info $info) => $info->access === InfoAccessEnum::UNLOCKED->value);

        return [$visible, $visible->pluck('formatted', 'field')];
    }
}
