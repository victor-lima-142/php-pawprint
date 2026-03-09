<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Carbon\Carbon;

class CustomerPaymentMethod extends Model
{
    use HasUuids, SoftDeletes;

    public $timestamps = true;
    protected $table = 'customer_payment_methods';
    protected $primaryKey = 'id';
    protected $keyType = 'string';

    protected $fillable = [
        'customer_id',
        'payment_method',
        'gateway',
        'gateway_token',
        'gateway_customer_id',
        'card_brand',
        'card_last_four',
        'card_holder_name',
        'card_exp_month',
        'card_exp_year',
        'is_default',
    ];

    protected $hidden = [
        'gateway',
        'gateway_token',
        'gateway_customer_id',
    ];

    protected $casts = [
        'is_default'    => 'boolean',
        'card_exp_month' => 'integer',
        'card_exp_year'  => 'integer',
    ];

    public function customer()
    {
        return $this->belongsTo(Customer::class, 'customer_id');
    }

    public function scopeDefault($query)
    {
        return $query->where('is_default', true);
    }

    public function isExpired(): bool
    {
        return Carbon::createFromDate($this->card_exp_year, $this->card_exp_month, 1)
            ->endOfMonth()
            ->isPast();
    }

    public function maskedCard(): string
    {
        return "**** **** **** {$this->card_last_four}";
    }
}
