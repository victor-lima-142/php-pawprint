<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class ProductVariant extends Model
{
    use HasUuids;

    public $timestamps = true;
    protected $table = 'product_variants';
    protected $primaryKey = 'id';
    protected $keyType = 'string';
    protected $fillable = [
        'product_id',
        'color',
        'size',
        'weight',
        'height',
        'width',
        'depth',
        'price',
    ];

    public function product()
    {
        return $this->belongsTo(Product::class);
    }

    public function cartItems()
    {
        return $this->hasMany(CartItem::class);
    }

    public function orderItems()
    {
        return $this->hasMany(OrderItem::class);
    }
}
