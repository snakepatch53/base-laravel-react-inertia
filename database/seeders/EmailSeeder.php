<?php

namespace Database\Seeders;

use App\Models\Email;
use Illuminate\Database\Seeder;

class EmailSeeder extends Seeder
{
    public function run(): void
    {
        Email::insert([
            ['name' => 'Info', 'email' => 'info@toproofingsolutions.com'],
        ]);
    }
}
