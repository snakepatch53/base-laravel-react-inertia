<?php

namespace Database\Seeders;

use App\Enums\InfoTypeEnum;
use App\Models\Info;
use Illuminate\Database\Seeder;

class InfoSeeder extends Seeder
{
    public function run(): void
    {
        // images
        Info::insert([
            ['label' => 'Logo', 'field' => 'logo', 'type' => InfoTypeEnum::IMAGE->value],
            ['label' => 'Favicon', 'field' => 'favicon', 'type' => InfoTypeEnum::IMAGE->value],
        ]);

        // credentials
        Info::insert([
            ['label' => 'Email User', 'field' => 'email_user', 'value' => env('MAIL_USERNAME', ''), 'type' => InfoTypeEnum::CREDENTIAL->value],
            ['label' => 'Email Pass', 'field' => 'email_pass', 'value' => env('MAIL_PASSWORD', ''), 'type' => InfoTypeEnum::CREDENTIAL->value],
            ['label' => 'LBSupport Api Url', 'field' => 'lbsupp_api_url', 'value' => '', 'type' => InfoTypeEnum::CREDENTIAL->value],
            ['label' => 'LBSupport Api Key', 'field' => 'lbsupp_api_key', 'value' => '', 'type' => InfoTypeEnum::CREDENTIAL->value],
            ['label' => 'Google Place Api Key', 'field' => 'google_place_api_key', 'value' => '', 'type' => InfoTypeEnum::CREDENTIAL->value],
            ['label' => 'Google Captcha Secret Key', 'field' => 'google_captcha_secret_key', 'value' => '', 'type' => InfoTypeEnum::CREDENTIAL->value],
        ]);

        // texts
        Info::insert([
            ['label' => 'Name', 'field' => 'name', 'value' => 'Instituto Superior Tecnológico Sucúa'],
            ['label' => 'Founder', 'field' => 'founder', 'value' => 'Colegio Nacional Técnico Sucúa'],
            ['label' => 'Founded', 'field' => 'founded', 'value' => '1997'],
            ['label' => 'Phone', 'field' => 'phone', 'value' => '(07) 274-0421'],
            ['label' => 'Email', 'field' => 'email', 'value' => 'secretaria@istsucua.edu.ec'],
            ['label' => 'Address', 'field' => 'address', 'value' => 'Efrén Zúñiga – Luis Sangurima, Sucúa, Ecuador'],
            ['label' => 'License', 'field' => 'license', 'value' => ''],
            ['label' => 'Google Captcha Api SiteKey', 'field' => 'google_captcha_api_sitekey', 'value' => ''],
            ['label' => 'Google Place ID', 'field' => 'google_place_id', 'value' => ''],
            ['label' => 'Map Iframe Src', 'field' => 'map_iframe_src', 'value' => 'https://www.google.com/maps?q=Instituto+Superior+Tecnologico+Sucua&output=embed'],
        ]);
    }
}
