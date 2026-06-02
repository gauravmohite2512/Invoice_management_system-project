<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('payments', function (Blueprint $table) {
            $table->id();
            $table->integer('user_id')->constrained('users');
            $table->integer('invoice_id')->constrained('invoices');
            $table->double('payment_amount')->default(0);
            $table->string('payment_mode');
            $table->string('reference_no');
            $table->date('payment_date');
            $table->double('balance_amount')->default(0);
            $table->tinyInteger('total_outstanding_paid')->default(0);
            $table->tinyInteger('payment_status')->default(0);
            $table->tinyInteger('payment_reciept_attached')->default(0);
            $table->string('payment_reciept')->default("0");
            $table->tinyInteger('is_flag')->default(0);
            $table->tinyInteger('is_deleted')->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('payments');
    }
};
