<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index(Request $request)
    {
        $limit = (int)$request->input('limit', 12);
        $search = $request->input('search');

        $products = Product::select('id', 'name', 'price', 'cover_image_1 as image', 'rating')
            ->when($search, function ($query) use ($search) {
                $query->where('name', 'like', '%{$search}%');
            })
            ->paginate($limit)
            ->withQueryString()
            ->through(function ($product) {
                return [
                    'id' => $product->id,
                    'name' => $product->name,
                    'price' => $product->price,
                    'image' => $product->image,
                    'rating' => doubleval($product->rating),
                ];
            });

        return Inertia::render('public/HomePage', [
            'products' => $products,
            'categories' => $this->getCategories(),
            'filters' => $request->only(['search', 'limit']),
        ]);
    }

    private function getCategories()
    {
        $categories = Category::select('id', 'name')
            ->orderBy('id')
            ->limit(5)
            ->get();

        $icons = [
            ['GiSittingDog', 'bg-blue-100', 'text-blue-400', 'border-blue-200'],
            ['GiCat', 'bg-green-100', 'text-green-400', 'border-green-200'],
            ['GiBirdCage', 'bg-orange-100', 'text-orange-400', 'border-orange-200'],
            ['GiTropicalFish', 'bg-cyan-100', 'text-cyan-400', 'border-cyan-200'],
            ['GiRabbit', 'bg-purple-100', 'text-purple-400', 'border-purple-200'],
        ];

        return $categories->values()->map(function ($category, $index) use ($icons) {
            return [
                'id' => $category->id,
                'label' => $category->name,
                'icon' => $icons[$index][0] ?? null,
                'bgColor' => $icons[$index][1] ?? null,
                'iconColor' => $icons[$index][2] ?? null,
                'borderColor' => $icons[$index][3] ?? null,
                'order' => $index + 1,
            ];
        });
    }

    public function showProduct(Request $request, string $id)
    {
        $limit = (int)$request->input('limit', 12);

        $product = Product::with('categories')->findOrFail($id);

        $categoryIds = $product->categories->pluck('id');

        $related = Product::select('id', 'name', 'price', 'cover_image_1 as image', 'rating')
            ->whereHas('categories', function ($query) use ($categoryIds) {
                $query->whereIn('categories.id', $categoryIds);
            })
            ->where('id', '!=', $product->id)
            ->paginate($limit)
            ->withQueryString()
            ->through(function ($item) {
                return [
                    'id' => $item->id,
                    'name' => $item->name,
                    'price' => $item->price,
                    'image' => $item->image,
                    'rating' => doubleval($item->rating),
                ];
            });

        return Inertia::render('public/ProductPage', [
            'product' => $product,
            'related' => $related,
            'filters' => $request->only(['limit']),
        ]);
    }
}
