<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Payment extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'invoice_id',
        'payment_amount',
        'payment_mode',
        'reference_no',
        'payment_date',
        'balance_amount',
        'total_outstanding_paid',
        'payment_status',
        'payment_reciept_attached',
        'payment_reciept',
        'is_flag',
        'is_deleted',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function invoice()
    {
        return $this->belongsTo(Invoice::class);
    }
}
