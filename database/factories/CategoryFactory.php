<?php

namespace Database\Factories;

use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Category>
 */
class CategoryFactory extends Factory
{
    public static $categories = [
        [
            'name' => 'cats',
            'used' => false,
        ],
        [
            'name' => 'dogs',
            'used' => false,
        ],
        [
            'name' => 'birds',
            'used' => false,
        ],
        [
            'name' => 'fish',
            'used' => false,
        ],
        [
            'name' => 'toy',
            'used' => false,
        ],
        [
            'name' => 'food',
            'used' => false,
        ],
        [
            'name' => 'clothes',
            'used' => false,
        ],
        [
            'name' => 'accessories',
            'used' => false,
        ],
        [
            'name' => 'medicines',
            'used' => false,
        ],
        [
            'name' => 'others',
            'used' => false,
        ]
    ];

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $category = $this->randomCategory();
        $hasParent = fake()->randomElement([true, false]);
        $parentCategory = $this->randomParentId();
        return [
            'name' => ucfirst($category['name']),
            'description' => fake()->paragraph(2),
            'image' => fake()->imageUrl(640, 480, strtolower($category['name']), true),
            'is_active' => true,
            'parent_id' => null,
        ];
    }

    public function randomCategory()
    {
        $result = fake()->randomElement(self::$categories);
        for ($i = 0; $i < sizeof(self::$categories); $i++) {
            if (!self::$categories[$i]['used'] && self::$categories[$i]['name'] == $result['name']) {
                self::$categories[$i]['used'] = true;
                return $result;
            }
        }
        return $result;
    }

    public function randomParentId()
    {
        return fake()->randomElement(Category::all()->pluck('id')->toArray());
    }
}
