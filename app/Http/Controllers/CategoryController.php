<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $limit = (int)$request->input('limit', 15);
        $offset = (int)$request->input('offset', 0);
        $search = $request->input('search');

        $baseQuery = Category::query()
            ->withCount('products')
            ->when($search, function ($query) use ($search) {
                $query->where('name', 'like', '%{$search}%');
            });

        $total = $baseQuery->count();

        $categories = $baseQuery
            ->with(['products' => function ($query) use ($limit) {
                $query->limit($limit);
            }])
            ->offset($offset)
            ->limit($limit)
            ->get()
            ->map(function ($category) {
                return [
                    'id' => $category->id,
                    'name' => $category->name,
                    'description' => $category->description,
                    'count' => $category->products_count,
                    'products' => $category->products,
                ];
            });

        return Inertia::render('public/CategoriesPage', [
            'data' => $categories,
            'meta' => [
                'total' => $total,
                'limit' => $limit,
                'offset' => $offset,
                'has_more' => ($offset + $limit) < $total,
            ],
            'filters' => $request->only(['search', 'limit', 'offset']),
        ]);
    }

    public function fetchSpecific(string $idOrName)
    {
        $category = Category::query()
            ->when($idOrName, function ($query, $term) {
                $query->where(function ($q) use ($term) {
                    if (is_numeric($term)) {
                        $q->where('id', $term);
                    } else {
                        $q->whereRaw('LOWER(name) LIKE ?', ['%' . strtolower($term) . '%']);
                    }

                });
            })
            ->firstOrFail(['id']);

        return redirect("/category/{$category['id']}");
    }

    public function showCategory(Request $request, string $id)
    {
        $size = $request->input('size', 10);
        $search = $request->input('search');

        $category = Category::withCount('products')->findOrFail($id);

        $productsQuery = $category->products();

        if ($search) {
            $productsQuery->where('name', 'like', '%{$search}%');
        }

        $products = $productsQuery->paginate($size)->withQueryString();
        $category['products'] = $products;
        return Inertia::render('public/CategoryPage', [
            'category' => $category,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(Category $category)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Category $category)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Category $category)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Category $category)
    {
        //
    }
}
