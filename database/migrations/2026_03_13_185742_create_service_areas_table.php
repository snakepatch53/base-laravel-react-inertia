<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('service_areas', function (Blueprint $table) {
            $table->timestamps();
            $table->id();

            $table->string('title');
            $table->string('slug');
            $table->string('description');
            $table->text('features');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('service_areas');
    }
};
