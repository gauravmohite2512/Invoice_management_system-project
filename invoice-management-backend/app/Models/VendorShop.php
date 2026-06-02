<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class VendorShop extends Model
{
    use HasFactory;

    protected $fillable = [
        "shop_id",
        "vendor_id"
    ];

    public function vendors()
    {
        return $this->belongsToMany(Vendor::class, 'vendor_shop', 'shop_id', 'vendor_id');
    }

    public function shops()
    {
        return $this->belongsToMany(Shop::class, 'vendor_shop', 'vendor_id', 'shop_id');
    }
}
