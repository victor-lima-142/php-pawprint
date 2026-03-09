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
        Schema::create('order_items', function (Blueprint $table) {
            $table->uuid("id")->primary()->comment("Primary Key");

            $table->foreignUuid("order_id")
                ->references("id")->on("orders")
                ->cascadeOnDelete();

            $table->foreignUuid("product_id")->nullable()
                ->references("id")->on("products")
                ->cascadeOnDelete();

            $table->foreignUuid("product_variant_id")->nullable()
                ->references("id")->on("product_variants")
                ->cascadeOnDelete();

            $table->integer("quantity")->default(1);
            $table->decimal("price", 20, 2);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('order_items');
    }
};
