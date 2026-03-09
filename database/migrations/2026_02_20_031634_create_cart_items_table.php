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
        Schema::create('cart_items', function (Blueprint $table) {
            $table->uuid("id")->primary()->comment("Primary Key");

            $table->foreignUuid("customer_cart_id")
                ->references("id")->on("customer_carts")
                ->cascadeOnDelete();

            $table->foreignUuid("product_id")->nullable()
                ->references("id")->on("products")
                ->cascadeOnDelete();

            $table->foreignUuid("product_variant_id")->nullable()
                ->references("id")->on("product_variants")
                ->cascadeOnDelete();

            $table->foreignUuid("applied_promotion_id")->nullable()
                ->references("id")->on("promotions")
                ->cascadeOnDelete();

            $table->integer("quantity")->default(1);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('cart_items');
    }
};
