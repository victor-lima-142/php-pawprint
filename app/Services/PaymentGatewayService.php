<?php

namespace App\Services;

use App\Models\Customer;
use Stripe\StripeClient;

class PaymentGatewayService
{
    protected StripeClient $client;
    protected string $gateway;

    public function __construct()
    {
        $secret = config('services.stripe.secret');

        if (blank($secret)) {
            throw new \RuntimeException('Stripe secret key is not configured.');
        }

        $this->gateway = config('services.payment_gateway.default', 'stripe');
        $this->client  = new StripeClient($secret);
    }

    public function tokenizeCard(Customer $customer, array $cardData): array
    {
        $gatewayCustomerId = $this->resolveGatewayCustomer($customer);

        $paymentMethod = $this->client->paymentMethods->create([
            'type' => 'card',
            'card' => [
                'exp_month' => $cardData['card_exp_month'],
                'exp_year'  => $cardData['card_exp_year'],
                'cvc'       => $cardData['card_cvv'],
            ],
            'billing_details' => [
                'name' => $cardData['card_holder_name'],
            ],
        ]);

        $this->client->paymentMethods->attach($paymentMethod->id, [
            'customer' => $gatewayCustomerId,
        ]);

        return [
            'gateway'             => $this->gateway,
            'gateway_token'       => $paymentMethod->id,
            'gateway_customer_id' => $gatewayCustomerId,
        ];
    }

    public function detachCard(string $gatewayToken): void
    {
        if (!$gatewayToken) {
            return;
        }

        $this->client->paymentMethods->detach($gatewayToken);
    }

    protected function resolveGatewayCustomer(Customer $customer): string
    {
        $existing = $customer->paymentMethods()
            ->whereNotNull('gateway_customer_id')
            ->value('gateway_customer_id');

        if ($existing) {
            return $existing;
        }

        $stripeCustomer = $this->client->customers->create([
            'name'  => $customer->user->name,
            'email' => $customer->user->email,
        ]);

        return $stripeCustomer->id;
    }
}
