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
        Schema::create('products', function (Blueprint $table) {
            $table->uuid("id")->primary()->comment("Primary Key");
            $table->string("name");
            $table->string("description");
            $table->string("sku")->nullable();
            $table->decimal("price", 20, 2);
            $table->integer("stock")->default(0);
            $table->decimal("rating")->default(4.5);
            $table->string("reference")->nullable();
            $table->string("cover_image_1");
            $table->string("cover_image_2")->nullable();
            $table->string("cover_image_3")->nullable();
            $table->string("cover_image_4")->nullable();
            $table->string("cover_image_5")->nullable();
            $table->string("ean")->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
