<?php

namespace Database\Factories;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\ProductCategory>
 */
class ProductCategoryFactory extends Factory
{

    /**
     * @inheritDoc
     */
    public function definition()
    {
        $product = $this->getProductUnprocessed();
        $category = $this->getCategory();
        logs()->info($product);
        logs()->info($category);
        return [
            'product_id' => $product['id'],
            'category_id' => $category['id']
        ];
    }

    public function getProductUnprocessed()
    {
        return fake()->randomElement(Product::all()->toArray());
    }

    public function getCategory()
    {
        return fake()->randomElement(Category::all()->toArray());
    }
}
