<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProductCategory extends Model
{
    /** @use HasFactory<\Database\Factories\ProductCategoryFactory> */
    use HasFactory, HasUuids;

    public $timestamps = true;
    protected $table = 'product_categories';
    protected $primaryKey = 'id';
    protected $keyType = 'string';
    protected $fillable = [
        'product_id',
        'category_id'
    ];
}
