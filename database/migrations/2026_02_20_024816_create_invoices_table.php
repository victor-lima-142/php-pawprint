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
        Schema::create('invoices', function (Blueprint $table) {
            $table->uuid("id")->primary()->comment("Primary Key");

            $table->foreignUuid("order_id")
                ->references("id")->on("orders")
                ->cascadeOnDelete();

            $table->string("invoice_number");
            $table->decimal("total", 20, 2);
            $table->decimal("sub_total", 20, 2);
            $table->decimal("discount", 20, 2)->nullable();
            $table->decimal("tax", 20, 2)->nullable();
            $table->string("status")->default("pending");
            $table->string("payment_method")->nullable();
            $table->string("payment_status")->nullable();
            $table->string("payment_reference")->nullable();
            $table->dateTime("paid_at")->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('invoices');
    }
};
