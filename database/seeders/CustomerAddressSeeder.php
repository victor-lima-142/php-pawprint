<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class CustomerAddressSeeder extends Seeder
{
    public function run(): void
    {
        $customers = \App\Models\Customer::doesntHave('addresses')
            ->inRandomOrder()
            ->get();


        foreach ($customers as $customer) {
            $customer->addresses()->create([
                'customer_id' => $customer->id,
                'address' => fake()->streetAddress(),
                'city' => fake()->city(),
                'state' => fake()->city(),
                'country' => fake()->country(),
                'zip_code' => fake()->postcode(),
                'neighborhood' => fake()->streetName(),
            ]);
        }
    }
}
