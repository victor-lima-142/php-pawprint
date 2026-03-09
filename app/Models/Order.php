<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    use HasUuids;

    public $timestamps = true;
    protected $table = 'orders';
    protected $primaryKey = 'id';
    protected $keyType = 'string';
    protected $fillable = [
        'customer_id',
        'placed_at',
        'shipped_at',
        'delivered_at',
        'status'
    ];

    public function customer()
    {
        return $this->belongsTo(Customer::class);
    }

    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }

    public function invoice()
    {
        return $this->hasOne(Invoice::class);
    }
}
