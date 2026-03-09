<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Shipping extends Model
{
    use HasUuids;

    public $timestamps = true;
    protected $table = 'shippings';
    protected $primaryKey = 'id';
    protected $keyType = 'string';
    protected $fillable = [
    ];
}
