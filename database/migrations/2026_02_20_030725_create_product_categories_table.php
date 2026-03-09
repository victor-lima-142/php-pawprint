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
        Schema::create('product_categories', function (Blueprint $table) {
            $table->uuid("id")->primary()->comment("Primary Key");

            $table->foreignUuid("product_id")->comment("Product Foreign Key")
                ->constrained("products")
                ->references("id")->on("products")
                ->cascadeOnDelete();

            $table->foreignUuid("category_id")->comment("Category Foreign Key")
                ->constrained("categories")
                ->references("id")->on("categories")
                ->cascadeOnDelete();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('product_categories');
    }
};
