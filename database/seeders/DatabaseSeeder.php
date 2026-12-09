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
            ScriptSeeder::class,
            ImageSeeder::class,
            PostSeeder::class,
            SlideSeeder::class,
            SocialSeeder::class,
            EmailSeeder::class,
            ServiceSeeder::class,
            PartnerSeeder::class,
            ScheduleSeeder::class,
            MilestoneSeeder::class,
            ServiceAreaSeeder::class,
            ProjectSeeder::class,

            StorageSeeder::class, // este se encarga de copiar los archivos de /database/seeders/assets a /storage/app/public/
        ]);
    }
}
