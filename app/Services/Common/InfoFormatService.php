<?php

namespace App\Services\Common;

use App\Models\Info;

class InfoFormatService
{
    private static $infos = null;
    public static function format($infos = null, $withCredentials = false)
    {
        if (!is_null($infos)) return self::prepare($infos, $withCredentials);
        if (isset(self::$infos)) return self::prepare(self::$infos, $withCredentials);
        return self::prepare(Info::all(), $withCredentials);
    }

    private static function prepare($infos, $withCredentials = false)
    {
        foreach ($infos as $info) {
            if ($info->type == 'credential' && !$withCredentials) $info->value = null;
        }
        $info = $infos->pluck('formatted', 'field');
        return [$infos, $info];
    }
}
