<?php

namespace Database\Seeders;

use App\Models\ServiceArea;
use Illuminate\Database\Seeder;

class ServiceAreaSeeder extends Seeder
{
    public function run(): void
    {
        ServiceArea::insert([[
            'title' => 'Allegheny',
            'slug' => 'allegheny',
            'description' => 'Professional roofing services throughout Allegheny County and nearby communities.',
            'features' => "Pittsburgh\nMcKeesport\nPenn Hills\nPlum\nMonroeville\nBethel Park",
        ], [
            'title' => 'Westmoreland',
            'slug' => 'westmoreland',
            'description' => 'Professional roofing services throughout Westmoreland County and nearby communities.',
            'features' => "Greensburg\nMurrysville\nLatrobe\nJeannette\nIrwin"
        ], [
            'title' => 'Fayette',
            'slug' => 'fayette',
            'description' => 'Professional roofing services throughout Fayette County and nearby communities.',
            'features' => "Uniontown\nConnellsville\nBrownsville\nMasontown"
        ], [
            'title' => 'Washington',
            'slug' => 'washington',
            'description' => 'Professional roofing services throughout Washington County and nearby communities.',
            'features' => "Washington\nCanonsburg\nCharleroi\nMonongahela"
        ]]);
    }
}
