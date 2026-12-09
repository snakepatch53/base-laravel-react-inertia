<?php

namespace Database\Seeders;

use App\Enums\UserTypeEnum;
use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::factory()->create([
            'name' => UserTypeEnum::ADMIN->value,
            'email' => 'admin@admin.com',
            'password' => bcrypt('admin')
        ]);
    }
}
