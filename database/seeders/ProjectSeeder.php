<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    public function run(): void
    {
        Project::insert([
            [
                'name' => 'Living Room Interior Painting',
                'description' => 'We transformed a deteriorated living room with cracked, stained walls into a bright and welcoming space. Full surface prep, priming, and two finish coats in a warm neutral tone delivered a lasting, professional result.',
                'image_before_id' => 1,
                'image_after_id' => 2,
            ],
            [
                'name' => 'Bedroom Color Refresh',
                'description' => 'A dated bedroom received a full color refresh with new wall color, painted trim, and baseboards. Floors and furniture were carefully protected throughout the process for a clean, disruption-free experience.',
                'image_before_id' => 3,
                'image_after_id' => 4,
            ]
        ]);
    }
}
