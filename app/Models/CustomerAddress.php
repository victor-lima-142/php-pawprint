<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class CustomerAddress extends Model
{
    use HasUuids;

    public $timestamps = true;
    protected $table = 'customer_addresses';
    protected $primaryKey = 'id';
    protected $keyType = 'string';
    protected $fillable = [
        'customer_id',
        'address',
        'city',
        'state',
        'country',
        'zip_code',
        'neighborhood',
        'active',
    ];

    public function customer()
    {
        return $this->belongsTo(Customer::class);
    }

    public function scopeDefault($query)
    {
        return $query->where('active', true);
    }

}
