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
                ['name' => 'Facebook', 'icon' => 'faFacebook', 'link' => 'https://www.facebook.com/profile.php?id=61570000661295'],
                ['name' => 'Youtube', 'icon' => 'faYoutube', 'link' => 'https://www.youtube.com/@toproofingsolutions'],
                ['name' => 'Instagram', 'icon' => 'faInstagram', 'link' => 'https://www.instagram.com/top.roofing.solutions?igsh=MWhvMDRtZ3RsNWdwdA%3D%3D'],
                ['name' => 'Google', 'icon' => 'faGoogle', 'link' => 'https://maps.app.goo.gl/7G2TtPbzksyaEStZ7'],
            ] as $social
        ) Social::create($social);
    }
}
