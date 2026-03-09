<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('customer_payment_methods', function (Blueprint $table) {
            $table->uuid('id')->primary()->comment('Primary Key');

            $table->foreignUuid('customer_id')
                ->constrained('customers')
                ->references('id')->on('customers')
                ->cascadeOnDelete();

            $table->enum('payment_method', ['credit_card', 'debit_card']);

            $table->string('gateway')->nullable();
            $table->string('gateway_token')->nullable();
            $table->string('gateway_customer_id')->nullable();

            $table->string('card_brand');
            $table->string('card_last_four', 4);
            $table->string('card_holder_name');
            $table->tinyInteger('card_exp_month');
            $table->smallInteger('card_exp_year');

            $table->boolean('is_default')->default(false);

            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('customer_payment_methods');
    }
};
