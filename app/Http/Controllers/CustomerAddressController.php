<?php

namespace App\Http\Controllers;

use App\Models\CustomerAddress;
use Illuminate\Http\Request;

class CustomerAddressController extends Controller
{
    public function addAddress(Request $request)
    {
        $user = $request->user();
        abort_if(!$user, 302, route('login'));
        $customer = $user->customer;
        abort_if(!$customer, 401, 'Customer not found.');

        $request->validate([
            'address' => 'required|string',
            'city' => 'required|string',
            'state' => 'required|string',
            'country' => 'required|string',
            'zip_code' => 'required|string',
            'neighborhood' => 'required|string',
        ]);
        $address = new CustomerAddress([
            'customer_id' => $customer->id,
            'address' => $request->input('address'),
            'city' => $request->input('city'),
            'state' => $request->input('state'),
            'country' => $request->input('country'),
            'zip_code' => $request->input('zip_code'),
            'neighborhood' => $request->input('neighborhood'),
        ]);
        $address->save();
        return $this->index($request, 201);
    }

    public function index(Request $request, int $status = null)
    {
        $user = $request->user();
        abort_if(!$user, 302, route('login'));
        $customer = $user->customer;
        abort_if(!$customer, 401, 'Customer not found.');
        $addresses = CustomerAddress::where('customer_id', $customer->id)->where('active', true)->get();
        if ($status != null) {
            return response()->json([
                'addresses' => $addresses,
            ], $status);
        }
        return response()->json([
            'addresses' => $addresses,
        ]);
    }

    public function updateAddress(Request $request, string $addressId)
    {
        $user = $request->user();
        abort_if(!$user, 302, route('login'));
        $customer = $user->customer;
        abort_if(!$customer, 401, 'Customer not found.');
        $address = CustomerAddress::find($addressId);
        abort_if(!$address, 404, 'Address not found.');

        $request->validate([
            'address' => 'required|string',
            'city' => 'required|string',
            'state' => 'required|string',
            'country' => 'required|string',
            'zip_code' => 'required|string',
            'neighborhood' => 'required|string',
        ]);
        $address->update([
            'address' => $request->input('address'),
            'city' => $request->input('city'),
            'state' => $request->input('state'),
            'country' => $request->input('country'),
            'zip_code' => $request->input('zip_code'),
            'neighborhood' => $request->input('neighborhood'),
        ]);
        return $this->index($request);
    }

    public function deleteAddress(Request $request, string $addressId)
    {
        $user = $request->user();
        abort_if(!$user, 302, route('login'));
        $customer = $user->customer;
        abort_if(!$customer, 401, 'Customer not found.');
        $address = CustomerAddress::find($addressId);
        abort_if(!$address, 404, 'Address not found.');

        $address->active = false;
        $address->default = false;
        $address->save();
        return $this->index($request);
    }
}
