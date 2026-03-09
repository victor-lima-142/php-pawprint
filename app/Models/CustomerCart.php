<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class CustomerCart extends Model
{
    use HasUuids;

    public $timestamps = true;
    protected $table = 'customer_carts';
    protected $primaryKey = 'id';
    protected $keyType = 'string';
    protected $fillable = [
        'customer_id',
        'is_active',
    ];

    public function customer()
    {
        return $this->belongsTo(Customer::class);
    }

    public function items()
    {
        return $this->hasMany(CartItem::class, 'customer_cart_id');
    }
}
