<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('coupons', function (Blueprint $table) {
            $table->uuid("id")->primary()->comment("Primary Key");
            $table->string("code");
            $table->decimal("discount_percentage", 5, 2);
            $table->boolean("is_active")->default(true);
            $table->integer("max_uses")->default(1);
            $table->dateTime("start_date")->nullable();
            $table->dateTime("end_date")->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('coupons');
    }
};
