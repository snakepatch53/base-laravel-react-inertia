<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('chat_messages', function (Blueprint $table) {
            $table->id();
            $table->timestamps();

            $table->uuid('session_id');
            $table->enum('role', ['user', 'assistant'])->default('user');
            $table->text('content');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('chat_messages');
    }
};
