<?php

namespace App\Http\Controllers;

use App\Models\CartItem;
use App\Models\Coupon;
use App\Models\Customer;
use App\Models\CustomerCart;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Validation\UnauthorizedException;
use Inertia\Inertia;

class CustomerCartController extends Controller
{
    public function index()
    {
        $cart = self::getActiveCart();

        $items = $cart->items()
            ->with(['product', 'productVariant'])
            ->get()
            ->map(function ($item) {
                return [
                    'id' => $item->id,
                    'quantity' => $item->quantity,
                    'price' => $item->product->price,
                    'subtotal' => $item->quantity * $item->product->price,
                    'product' => $item->product,
                    'variant' => $item->productVariant,
                ];
            });

        return Inertia::render('protected/CartPage', [
            'cart' => [
                'id' => $cart->id,
                'items' => $items,
                'total' => $items->sum('subtotal'),
            ]
        ]);
    }

    public static function getActiveCart()
    {
        $user = auth()->user();
        if (!$user) throw new UnauthorizedException('User not logged');
        $customer = Customer::where('user_id', $user->id)->first();
        if (!$customer) throw new UnauthorizedException('Customer not found for user');

        return CustomerCart::firstOrCreate([
            'customer_id' => $customer->id,
            'is_active' => true
        ]);
    }

    public function fetchCart()
    {
        $cart = self::getActiveCart();

        $items = $cart->items()->with(['product', 'productVariant'])->get();

        return response()->json([
            'cart_id' => $cart->id,
            'items' => $items,
        ]);
    }

    public function addItem(Request $request)
    {
        $request->validate([
            'product_id' => 'required|uuid|exists:products,id',
            'product_variant_id' => 'nullable|uuid|exists:product_variants,id',
            'quantity' => 'integer|min:1'
        ]);

        $cart = self::getActiveCart();
        $quantity = $request->input('quantity', 1);

        $cartItem = $cart->items()
            ->where('product_id', $request->product_id)
            ->where('product_variant_id', $request->product_variant_id)
            ->first();

        if ($cartItem) {
            $product = Product::find($request->product_id);
            $newQuantity = $cartItem->quantity + $quantity;
            $cartItem->quantity = min($newQuantity, $product->stock);
            $cartItem->save();
        } else {
            $cartItem = $cart->items()->create([
                'product_id' => $request->product_id,
                'product_variant_id' => $request->product_variant_id,
                'quantity' => $quantity,
            ]);
        }

        return response()->json(['message' => 'Item adicionado', 'item' => $cartItem]);
    }

    public function updateQuantity(Request $request, string $itemId)
    {
        $request->validate([
            'quantity' => 'required|integer'
        ]);

        $cartItem = CartItem::whereHas('customerCart', function ($q) {
            $q->where('customer_id', auth()->user()->customer->id);
        })->findOrFail($itemId);

        $quantity = $request->input('quantity');

        if ($quantity <= 0) {
            $cartItem->delete();
            return response()->json(['message' => 'Item removido do carrinho']);
        }

        $maxStock = $cartItem->product->stock;
        $cartItem->update([
            'quantity' => min($quantity, $maxStock)
        ]);

        return response()->json(['message' => 'Quantidade atualizada', 'item' => $cartItem]);
    }

    public function removeItem(string $itemId)
    {
        $cartItem = CartItem::whereHas('customerCart', function ($q) {
            $q->where('customer_id', auth()->user()->customer->id);
        })->findOrFail($itemId);

        $cartItem->delete();

        return response()->json(['message' => 'Item removido com sucesso']);
    }

    public function clearCart()
    {
        $cart = self::getActiveCart();
        $cart->items()->delete();

        return response()->json(['message' => 'Carrinho esvaziado']);
    }

    public function validateCoupon(Request $request)
    {
        $request->validate(['code' => 'required|string']);

        $coupon = Coupon::where('code', strtoupper($request->code))
            ->where('is_active', true)
            ->where(function ($q) {
                $q->whereNull('start_date')->orWhere('start_date', '<=', now());
            })
            ->where(function ($q) {
                $q->whereNull('end_date')->orWhere('end_date', '>=', now());
            })
            ->first();

        if (!$coupon) {
            return response()->json(['error' => 'Cupom inválido, expirado ou não encontrado.'], 404);
        }

        return response()->json([
            'message' => 'Cupom válido',
            'coupon' => $coupon
        ]);
    }
}
