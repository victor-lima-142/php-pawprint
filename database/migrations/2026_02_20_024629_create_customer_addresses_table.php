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
        Schema::create('customer_addresses', function (Blueprint $table) {
            $table->uuid("id")->primary()->comment("Primary Key");

            $table->foreignUuid("customer_id")->constrained("customers")
                ->references("id")->on("customers")
                ->cascadeOnDelete();

            $table->string("address");
            $table->string("city");
            $table->string("state");
            $table->boolean("active")->default(true);
            $table->boolean("default")->default(false);
            $table->string("country");
            $table->string("zip_code");
            $table->string("neighborhood")->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('customer_addresses');
    }
};
