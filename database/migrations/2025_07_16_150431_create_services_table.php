<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->timestamps();

            $table->string('name');
            $table->string('slug')->unique();
            $table->string('icon');
            $table->string('tagline');
            $table->integer('projects')->default(0);
            $table->text('description');
            $table->text('features');
            $table->text('process');
            $table->text('page')->nullable();
            $table->json('faqs');
            $table->json('sub_services')->nullable();
            $table->json('cta')->nullable();
            $table->json('image_ids')->nullable();
            $table->foreignId('image_id')->nullable()->constrained('images', 'id')->restrictOnDelete();
            $table->foreignId('parent_service_id')->nullable()->constrained('services', 'id')->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('services');
    }
};
