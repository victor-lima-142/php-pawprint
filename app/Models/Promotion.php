<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Promotion extends Model
{
    use HasUuids;

    public $timestamps = true;
    protected $table = 'promotions';
    protected $primaryKey = 'id';
    protected $keyType = 'string';
    protected $fillable = [
        'name',
        'description',
        'discount_percentage',
        'discount_value',
        'is_active',
        'start_date',
        'end_date',
    ];

    public function cartItems()
    {
        return $this->hasMany(CartItem::class, 'applied_promotion_id');
    }
}
