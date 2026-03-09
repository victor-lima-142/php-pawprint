<?php

namespace App\Http\Controllers;

use App\Models\CustomerPaymentMethod;
use App\Services\PaymentGatewayService;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class CustomerPaymentMethodController extends Controller
{
    public function __construct(protected PaymentGatewayService $gateway) {}

    public function index(Request $request, int $status = null)
    {
        $methods = $request->user()
            ->customer
            ->paymentMethods()
            ->get();

        if ($status) {
            return response()->json($methods, $status);
        }

        return response()->json($methods);
    }

    public function show(Request $request, string $id)
    {
        return response()->json($this->findOrFail($request, $id));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'payment_method'   => ['required', Rule::in(['credit_card', 'debit_card'])],
            'card_brand'       => ['required', 'string'],
            'card_last_four'   => ['required', 'digits:4'],
            'card_holder_name' => ['required', 'string', 'max:100'],
            'card_exp_month'   => ['required', 'integer', 'min:1', 'max:12'],
            'card_exp_year'    => ['required', 'integer', 'min:' . date('Y')],
            'card_cvv'         => ['required', 'string', 'min:3', 'max:4'],
            'is_default'       => ['boolean'],
        ]);

        $customer      = $request->user()->customer;
        $gatewayResult = $this->gateway->tokenizeCard($customer, $data);

        if (!empty($data['is_default'])) {
            $this->clearDefault($customer->id);
        }

        $method = $customer->paymentMethods()->create([
            'payment_method'      => $data['payment_method'],
            'gateway'             => $gatewayResult['gateway'],
            'gateway_token'       => $gatewayResult['gateway_token'],
            'gateway_customer_id' => $gatewayResult['gateway_customer_id'],
            'card_brand'          => $data['card_brand'],
            'card_last_four'      => $data['card_last_four'],
            'card_holder_name'    => strtoupper($data['card_holder_name']),
            'card_exp_month'      => $data['card_exp_month'],
            'card_exp_year'       => $data['card_exp_year'],
            'is_default'          => $data['is_default'] ?? false,
        ]);

        return $this->index($request, 201);
    }

    public function update(Request $request, string $id)
    {
        $method = $this->findOrFail($request, $id);

        $data = $request->validate([
            'card_holder_name' => ['sometimes', 'string', 'max:100'],
            'card_exp_month'   => ['sometimes', 'integer', 'min:1', 'max:12'],
            'card_exp_year'    => ['sometimes', 'integer', 'min:' . date('Y')],
            'is_default'       => ['sometimes', 'boolean'],
        ]);

        if (!empty($data['is_default'])) {
            $this->clearDefault($request->user()->customer->id, $method->id);
        }

        if (isset($data['card_holder_name'])) {
            $data['card_holder_name'] = strtoupper($data['card_holder_name']);
        }

        $method->update($data);

        return $this->index($request);
    }

    public function destroy(Request $request, string $id)
    {
        $method = $this->findOrFail($request, $id);

        $this->gateway->detachCard($method->gateway_token);

        $method->delete();

        return $this->index($request);
    }

    public function setDefault(Request $request, string $id)
    {
        $method = $this->findOrFail($request, $id);
        abort_if(!$method, 400, ['message' => 'Payment method not found.']);
        $this->clearDefault($request->user()->customer->id, $method->id);
        $method->is_default = true;
        $method->save();
        return $this->index($request);
    }

    private function findOrFail(Request $request, string $id): CustomerPaymentMethod
    {
        return $request->user()->customer->paymentMethods()->findOrFail($id);
    }

    private function clearDefault(string $customerId, ?string $exceptId = null): void
    {
        CustomerPaymentMethod::where('customer_id', $customerId)
            ->where('is_default', true)
            ->when($exceptId, fn($q) => $q->where('id', '!=', $exceptId))
            ->update(['is_default' => false]);
    }
}
