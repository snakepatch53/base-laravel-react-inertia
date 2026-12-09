<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ImageSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('images')->insert([

            ['id' => 1, 'name' => 'img-1.webp', 'alt' => 'Architectural Shingle Reroof', 'date' => now()],
            ['id' => 2, 'name' => 'img-2.webp', 'alt' => 'Hardie Plank Refresh', 'date' => now()],
            ['id' => 3, 'name' => 'img-3.webp', 'alt' => 'EPDM Flat Roof', 'date' => now()],
            ['id' => 4, 'name' => 'img-4.webp', 'alt' => '32-Window Replacement', 'date' => now()],
            ['id' => 5, 'name' => 'img-5.webp', 'alt' => 'Seamless Aluminum Install', 'date' => now()],
            ['id' => 6, 'name' => 'img-6.webp', 'alt' => 'Cedar Shake Refresh', 'date' => now()],
            ['id' => 7, 'name' => 'img-7.webp', 'alt' => 'Storm-damage Restoration', 'date' => now()],
            ['id' => 8, 'name' => 'img-8.webp', 'alt' => 'Designer Asphalt Reroof', 'date' => now()],
            ['id' => 9, 'name' => 'img-9.webp', 'alt' => 'Custom Bay Window Build', 'date' => now()],
        ]);
    }
}
