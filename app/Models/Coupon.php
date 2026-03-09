<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Coupon extends Model
{
    use HasUuids;

    public $timestamps = true;
    protected $table = 'coupons';
    protected $primaryKey = 'id';
    protected $keyType = 'string';
    protected $fillable = [
        'code',
        'discount_percentage',
        'is_active',
        'max_uses',
        'start_date',
        'end_date',
    ];
}
