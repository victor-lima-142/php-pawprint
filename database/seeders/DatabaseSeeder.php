<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use App\Models\ProductCategory;
use App\Models\User;
use Database\Factories\UserFactory;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        UserFactory::getSudo()->save();
        User::factory(10)->create();
        Product::factory(300)->create();
        Category::factory(10)->create();
        ProductCategory::factory(400)->create();
        $this->call([
            CustomerSeeder::class,
            CustomerAddressSeeder::class,
            CustomerPaymentMethodSeeder::class,
        ]);
    }
}
