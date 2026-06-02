<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Invoice extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'shop_id',
        'vendor_id',
        'received_mode',
        'reference_no',
        'received_date',
        'generated_date',
        'due_date',
        'current_due_amount',
        'previous_balance',
        'late_payment_charges',
        'other_charges',
        'payment_status',
        'invoice_attached',
        'invoice_document',
        'status',
        'is_deleted',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function shop()
    {
        return $this->belongsTo(Shop::class);
    }

    public function vendor()
    {
        return $this->belongsTo(Vendor::class);
    }
}
