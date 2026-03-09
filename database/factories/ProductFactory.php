<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Random\RandomException;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Product>
 */
class ProductFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     * @throws RandomException
     */
    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'description' => fake()->paragraph(2),
            'sku' => fake()->ean8(),
            'price' => fake()->randomFloat(2, 1, 1000),
            'stock' => random_int(1, 100),
            'rating' => random_int(1, 5),
            'reference' => fake()->isbn13(),
            'cover_image_1' => $this->imageUrl(),
            'cover_image_2' => $this->imageUrl(),
            'cover_image_3' => $this->imageUrl(),
            'cover_image_4' => $this->imageUrl(),
            'cover_image_5' => $this->imageUrl(),
            'ean' => fake()->ean8(),
        ];
    }

    private function imageUrl(int $width = 640, int $height = 480): string
    {
        return 'https://picsum.photos/seed/' . $this->faker->uuid() . '/' . $width . '/' . $height;
    }
}
