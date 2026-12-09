<?php

namespace Database\Seeders;

use App\Models\Slide;
use Illuminate\Database\Seeder;

class SlideSeeder extends Seeder
{
    public function run(): void
    {
        Slide::insert([[
            'badge' => "Roofing . Repair . Ruber . Siding . Windows . Gutters",
            'title' => "Pittsburgh's roofing experts",
            'description' => "Complete roofing solutions for Pittsburgh, PA — owner-led crew protecting homes across Allegheny, Westmoreland, Fayette & Washington counties. Licensed, bonded & insured. Emergency service within 24 hours.",
            'cta' => "Free Estimate",
            'cta_link' => '/contact',
            'image_id' => 1,
        ]]);
    }
}
