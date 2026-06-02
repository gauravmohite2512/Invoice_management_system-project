<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class InvoiceComment extends Model
{
    use HasFactory;

    protected $fillable = [
        "user_id",
        "incoice_id",
        "comment"
    ];
}