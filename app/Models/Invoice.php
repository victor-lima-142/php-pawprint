<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Invoice extends Model
{
    use HasUuids;

    public $timestamps = true;
    protected $table = 'invoices';
    protected $primaryKey = 'id';
    protected $keyType = 'string';
    protected $fillable = [
        'order_id',
        'invoice_number',
        'total',
        'sub_total',
        'discount',
        'tax',
        'status',
        'payment_method',
        'payment_status',
        'payment_reference',
        'paid_at',
    ];

    public function order()
    {
        return $this->belongsTo(Order::class);
    }
}
