<?php

namespace Database\Seeders;

use App\Models\Social;
use Illuminate\Database\Seeder;

class SocialSeeder extends Seeder
{
    public function run(): void
    {
        foreach (
            [
                ['name' => 'Facebook', 'icon' => 'faFacebook', 'link' => 'https://www.facebook.com/profile.php?id=61571969525536'],
                ['name' => 'Instagram', 'icon' => 'faInstagram', 'link' => 'https://instagram.com/istsucua'],
                ['name' => 'TikTok', 'icon' => 'faTiktok', 'link' => 'https://www.tiktok.com/@ist_sucua'],
                ['name' => 'YouTube', 'icon' => 'faYoutube', 'link' => 'https://www.youtube.com/@istsucua'],
                ['name' => 'WhatsApp', 'icon' => 'faWhatsapp', 'link' => 'https://chat.whatsapp.com/DpBz7BKBL7sEPwXpJ1xnnb'],
            ] as $social
        ) {
            Social::create($social);
        }
    }
}
