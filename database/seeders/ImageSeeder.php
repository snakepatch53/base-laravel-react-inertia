<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ImageSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('images')->insert([
            ['id' => 1, 'name' => 'ist-career-software.jpg', 'alt' => 'Ilustración de código', 'date' => now()],
            ['id' => 2, 'name' => 'ist-career-agroecology.jpg', 'alt' => 'Ilustración de agroecología', 'date' => now()],
            ['id' => 3, 'name' => 'ist-career-accounting.jpg', 'alt' => 'Ilustración de datos', 'date' => now()],
            ['id' => 4, 'name' => 'ist-career-early-education.jpg', 'alt' => 'Ilustración de componentes', 'date' => now()],
            ['id' => 5, 'name' => 'ist-news-admission.jpg', 'alt' => 'Ilustración de inicio', 'date' => now()],
            ['id' => 6, 'name' => 'ist-news-scholarships.jpg', 'alt' => 'Ilustración de becas', 'date' => now()],
            ['id' => 7, 'name' => 'ist-news-teachers.jpg', 'alt' => 'Ilustración de documentación', 'date' => now()],
            ['id' => 8, 'name' => 'ist-news-fair.jpg', 'alt' => 'Ilustración de eventos', 'date' => now()],
        ]);
    }
}
