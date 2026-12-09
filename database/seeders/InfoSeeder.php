<?php

namespace Database\Seeders;

use App\Enums\InfoAccessEnum;
use App\Enums\InfoSectionEnum;
use App\Enums\InfoTypeEnum;
use App\Models\Info;
use Illuminate\Database\Seeder;

class InfoSeeder extends Seeder
{
    public function run(): void
    {
        $text = InfoTypeEnum::TEXT->value;
        $image = InfoTypeEnum::IMAGE->value;
        $tag = InfoTypeEnum::TAG->value;

        $assets = InfoSectionEnum::ASSETS->value;
        $info = InfoSectionEnum::INFO->value;
        $integrations = InfoSectionEnum::INTEGRATIONS->value;

        $unlocked = InfoAccessEnum::UNLOCKED->value;
        $unlockable = InfoAccessEnum::UNLOCKEABLE->value;

        Info::insert([
            ['label' => 'Logo (fondo claro)', 'field' => 'logo', 'value' => null, 'type' => $image, 'section' => $assets, 'access' => $unlocked],
            ['label' => 'Logo (fondo oscuro)', 'field' => 'logo_dark', 'value' => null, 'type' => $image, 'section' => $assets, 'access' => $unlocked],
            ['label' => 'Favicon (fondo claro)', 'field' => 'favicon', 'value' => null, 'type' => $image, 'section' => $assets, 'access' => $unlocked],
            ['label' => 'Favicon (fondo oscuro)', 'field' => 'favicon_dark', 'value' => null, 'type' => $image, 'section' => $assets, 'access' => $unlocked],
            ['label' => 'Nombre', 'field' => 'name', 'value' => 'Instituto Superior Tecnológico Sucúa', 'type' => $text, 'section' => $info, 'access' => $unlocked],
            [
                'label' => 'Destinatarios de leads',
                'field' => 'email_receivers',
                'value' => 'secretaria@istsucua.edu.ec',
                'type' => $tag,
                'section' => $integrations,
                'access' => $unlockable,
            ],
        ]);
    }
}
