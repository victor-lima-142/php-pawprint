<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class CartItem extends Model
{
    use HasUuids;

    public $timestamps = true;
    protected $table = 'cart_items';
    protected $primaryKey = 'id';
    protected $keyType = 'string';
    protected $fillable = [
        'cart_id',
        'product_id',
        'product_variant_id',
        'applied_promotion_id',
        'quantity',
    ];

    public function customerCart()
    {
        return $this->belongsTo(CustomerCart::class, 'customer_cart_id');
    }

    public function product()
    {
        return $this->belongsTo(Product::class);
    }

    public function productVariant()
    {
        return $this->belongsTo(ProductVariant::class);
    }

    public function appliedPromotion()
    {
        return $this->belongsTo(Promotion::class, 'applied_promotion_id');
    }
}
