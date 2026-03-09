<?php

namespace Database\Seeders;

use App\Models\Customer;
use Faker\Factory as Faker;
use Illuminate\Database\Seeder;

class CustomerPaymentMethodSeeder extends Seeder
{
    const GATEWAYS    = ['stripe', 'pagarme', 'mercadopago'];
    const CARD_BRANDS = ['visa', 'mastercard', 'elo', 'amex', 'hipercard'];
    const CARD_TYPES  = ['credit_card', 'debit_card'];

    public function run(): void
    {
        $faker = Faker::create('pt_BR');

        $customers = Customer::doesntHave('paymentMethods')
            ->inRandomOrder()
            ->get();

        foreach ($customers as $customer) {
            $totalMethods = rand(1, 2);
            $usedTypes    = [];

            for ($i = 0; $i < $totalMethods; $i++) {
                $availableTypes = array_diff(self::CARD_TYPES, $usedTypes);

                if (empty($availableTypes)) {
                    break;
                }

                $paymentMethod = $faker->randomElement(array_values($availableTypes));
                $usedTypes[]   = $paymentMethod;

                $gateway  = $faker->randomElement(self::GATEWAYS);
                $expYear  = $faker->numberBetween(date('Y'), date('Y') + 6);
                $expMonth = $faker->numberBetween(1, 12);

                $customer->paymentMethods()->create([
                    'payment_method'      => $paymentMethod,
                    'gateway'             => $gateway,
                    'gateway_token'       => $gateway . '_tok_' . $faker->bothify('??##??##??##??##'),
                    'gateway_customer_id' => $gateway . '_cus_' . $faker->bothify('??##??##??'),
                    'card_brand'          => $faker->randomElement(self::CARD_BRANDS),
                    'card_last_four'      => $faker->numerify('####'),
                    'card_holder_name'    => strtoupper($faker->name()),
                    'card_exp_month'      => $expMonth,
                    'card_exp_year'       => $expYear,
                    'is_default'          => $i === 0,
                ]);
            }
        }
    }
}
