<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            UserSeeder::class,
            InfoSeeder::class,
            ImageSeeder::class,
            ServiceSeeder::class,
            PostSeeder::class,
            SocialSeeder::class,
            ScheduleSeeder::class,
            StorageSeeder::class,
        ]);
    }
}
