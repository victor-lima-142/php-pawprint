<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Customer extends Model
{
    use HasUuids;

    public $timestamps = true;
    protected $table = 'customers';
    protected $primaryKey = 'id';
    protected $keyType = 'string';
    protected $fillable = [
        'user_id',
        'phone',
        'tax_id',
        'is_phone_verified',
        'is_email_verified',
    ];

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function addresses()
    {
        return $this->hasMany(CustomerAddress::class);
    }

    public function carts()
    {
        return $this->hasMany(CustomerCart::class);
    }

    public function orders()
    {
        return $this->hasMany(Order::class);
    }

    public function paymentMethods()
    {
        return $this->hasMany(CustomerPaymentMethod::class);
    }

    public function defaultPaymentMethod()
    {
        return $this->hasOne(CustomerPaymentMethod::class)->where('is_default', true);
    }
}
