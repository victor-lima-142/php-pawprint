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
        Schema::create('customers', function (Blueprint $table) {
            $table->uuid("id")->primary()->comment("Primary Key");

            $table->foreignId("user_id")
                ->unique()
                ->constrained("users")
                ->references("id")->on("users")
                ->cascadeOnDelete();

            $table->string("phone")->nullable();
            $table->string("tax_id")->nullable();
            $table->boolean("is_phone_verified")->default(false);
            $table->boolean("is_email_verified")->default(false);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('customers');
    }
};
