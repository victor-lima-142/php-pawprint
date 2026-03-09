<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use App\Models\CustomerAddress;
use App\Models\CustomerPaymentMethod;
use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CustomerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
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
    public function show(Customer $customer)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Customer $customer)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Customer $customer)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Customer $customer)
    {
        //
    }

    public function accountMe(Request $request)
    {
        abort_if(!$request->user(), 302, route('login'));
        abort_if(!$request->user()->customer, 401, 'Customer not found.');

        $user = $request->user();
        $customer = $user->customer;
        $addresses = CustomerAddress::where('customer_id', $customer->id)->where('active', true)->get();
        $cart = CustomerCartController::getActiveCart();
        $methods = CustomerPaymentMethod::where('customer_id', $user->customer->id)
            ->get();
        $items = $cart->items()->with(['product', 'productVariant'])->get();
        $orders = Order::where('customer_id', $customer->id)->get();
        $cart['items'] = $items;

        return Inertia::render('protected/AccountPage', [
            'addresses' => $addresses,
            'cart' => $cart,
            'methods' => $methods,
            'orders' => $orders,
            'user' => $user,
        ]);
    }
}
