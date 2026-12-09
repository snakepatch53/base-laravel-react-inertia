<?php

use App\Enums\InfoAccessEnum;
use App\Enums\InfoSectionEnum;
use App\Enums\InfoTypeEnum;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('infos', function (Blueprint $table) {
            $table->id();
            $table->timestamps();

            $table->string('type')->default(InfoTypeEnum::TEXT->value);
            $table->string('section')->default(InfoSectionEnum::INFO->value);
            $table->string('access')->default(InfoAccessEnum::UNLOCKED->value);
            $table->string('label');
            $table->string('field')->unique();
            $table->text('value')->nullable();

            $table->index('section');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('infos');
    }
};
