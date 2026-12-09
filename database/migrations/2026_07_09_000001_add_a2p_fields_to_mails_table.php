<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('mails', function (Blueprint $table) {
            $table->string('first_name')->nullable()->after('name');
            $table->string('last_name')->nullable()->after('first_name');
            $table->string('zip_code')->nullable()->after('address');
            $table->boolean('marketing_consent')->default(false)->after('message');
            $table->boolean('non_marketing_consent')->default(false)->after('marketing_consent');
        });
    }

    public function down(): void
    {
        Schema::table('mails', function (Blueprint $table) {
            $table->dropColumn(['first_name', 'last_name', 'zip_code', 'marketing_consent', 'non_marketing_consent']);
        });
    }
};
