<?php

namespace Database\Seeders;

use App\Models\Schedule;
use Illuminate\Database\Seeder;

class ScheduleSeeder extends Seeder
{
    public function run(): void
    {
        Schedule::insert([
            ['days' => 'Lunes a viernes', 'hours' => '14:00 – 22:00'],
        ]);
    }
}
