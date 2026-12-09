<?php

namespace Database\Seeders;

use App\Models\Partner;
use Illuminate\Database\Seeder;

class PartnerSeeder extends Seeder
{
    public function run(): void
    {
        Partner::insert([
            ['image' => 'sherwin-williams.webp', 'name' => 'Sherwin Williams'],
            ['image' => 'benjamin-moore.webp', 'name' => 'Benjamin Moore'],
            ['image' => 'behr.webp', 'name' => 'Behr'],
            ['image' => 'ppg-paints.webp', 'name' => 'PPG Paints'],
            ['image' => 'usg.webp', 'name' => 'USG'],
            ['image' => 'home-depot.webp', 'name' => 'Home Depot'],
            ['image' => 'lowes.webp', 'name' => 'Lowe\'s'],
        ]);
    }
}
