<?php

namespace Database\Seeders;

use App\Models\Schedule;
use Illuminate\Database\Seeder;

class ScheduleSeeder extends Seeder
{
    public function run(): void
    {
        Schedule::insert([
            ['days' => "Monday - Sunday", 'hours' => '8:00 AM - 6:00 PM'],
        ]);
    }
}
