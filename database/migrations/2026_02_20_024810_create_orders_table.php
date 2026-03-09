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
        Schema::create('orders', function (Blueprint $table) {
            $table->uuid("id")->primary()->comment("Primary Key");
            $table->foreignUuid("customer_id")->constrained("customers")
                ->references("id")->on("customers")
                ->cascadeOnDelete();
            $table->dateTime("placed_at")->nullable();
            $table->dateTime("shipped_at")->nullable();
            $table->dateTime("delivered_at")->nullable();
            $table->string("status")->default("pending");
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
