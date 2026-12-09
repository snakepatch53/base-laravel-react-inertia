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
            ['label' => 'Favicon', 'field' => 'favicon', 'type' => InfoTypeEnum::IMAGE->value]
        ]);

        // credentials
        Info::insert([
            ['label' => 'Email User', 'field' => 'email_user', 'value' => env('MAIL_USERNAME', ''), 'type' => InfoTypeEnum::CREDENTIAL->value],
            ['label' => 'Email Pass', 'field' => 'email_pass', 'value' => env('MAIL_PASSWORD', ''), 'type' => InfoTypeEnum::CREDENTIAL->value],
            ['label' => 'LBSupport Api Url', 'field' => 'lbsupp_api_url', 'value' => env('LBSUPP_API_URL', ''), 'type' => InfoTypeEnum::CREDENTIAL->value],
            ['label' => 'LBSupport Api Key', 'field' => 'lbsupp_api_key', 'value' => env('LBSUPP_API_KEY', ''), 'type' => InfoTypeEnum::CREDENTIAL->value],
            ['label' => 'Google Place Api Key', 'field' => 'google_place_api_key', 'value' => env('GOOGLE_PLACE_API_KEY', ''), 'type' => InfoTypeEnum::CREDENTIAL->value],
            ['label' => 'Google Captcha Secret Key', 'field' => 'google_captcha_secret_key', 'value' => env('GOOGLE_CAPTCHA_SECRET_KEY', ''), 'type' => InfoTypeEnum::CREDENTIAL->value],
        ]);

        // texts
        Info::insert([
            ['label' => 'Name', 'field' => 'name', 'value' => "Top Roofing Solutions"],
            ['label' => 'Founder', 'field' => 'founder', 'value' => ""],
            ['label' => 'Founded', 'field' => 'founded', 'value' => "2014"],
            ['label' => 'Phone', 'field' => 'phone', 'value' => "+1 (412) 722-2008"],
            ['label' => 'Email', 'field' => 'email', 'value' => "info@toproofingsolutions.com"],
            ['label' => 'Address', 'field' => 'address', 'value' => "1416 Lincoln Hwy, North Versailles Township, PA"],
            ['label' => 'License', 'field' => 'license', 'value' => ""],
            ['label' => 'Google Captcha Api SiteKey', 'field' => 'google_captcha_api_sitekey', 'value' => '6LcTyQctAAAAALOcPEEV3jPAZLVX89rV4_ql14bJ'],
            ['label' => 'Google Place ID', 'field' => 'google_place_id', 'value' => 'ChIJRwPNp-znNIgRXgakUqo8ZiI'],
            ['label' => 'Map Iframe Src', 'field' => 'map_iframe_src', 'value' => "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d156.76753782204415!2d-79.7962672!3d40.3743976!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8834e7eca7cd0347%3A0x22663caa52a4065e!2sTop%20Roofing%20Solutions%20Corporation!5e1!3m2!1ses!2sec!4v1780063042575!5m2!1ses!2sec"],
        ]);
    }
}
