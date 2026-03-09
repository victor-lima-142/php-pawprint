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
        Schema::create('product_variants', function (Blueprint $table) {
            $table->uuid("id")->primary()->comment("Primary Key");

            $table->foreignUuid("product_id")->constrained()
                ->references("id")->on("products")
                ->cascadeOnDelete();

            $table->string("color")->nullable();
            $table->string("size")->nullable();
            $table->string("weight")->nullable();
            $table->string("height")->nullable();
            $table->string("width")->nullable();
            $table->string("depth")->nullable();
            $table->decimal("price", 20, 2)->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('product_variants');
    }
};
