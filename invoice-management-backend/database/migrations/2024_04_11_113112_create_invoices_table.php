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
        Schema::create('invoices', function (Blueprint $table) {
            $table->id();
            $table->integer('user_id')->constrained('users');
            $table->integer('shop_id')->constrained('shops');
            $table->integer('vendor_id')->constrained('vendors');
            $table->string('received_mode');
            $table->string('reference_no');
            $table->date('received_date');
            $table->date('generated_date');
            $table->date('due_date');
            $table->double('current_due_amount')->default(0);
            $table->double('previous_balance')->default(0);
            $table->double('late_payment_charges')->default(0);
            $table->double('other_charges')->default(0);
            $table->tinyInteger('payment_status')->default(0);
            $table->tinyInteger('invoice_attached')->default(0);
            $table->string('invoice_document')->default("0");
            $table->tinyInteger('status')->default(0);
            $table->tinyInteger('is_deleted')->default(0);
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
