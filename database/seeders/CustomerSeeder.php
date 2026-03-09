<?php

namespace Database\Seeders;

use App\Models\Customer;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CustomerSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        $users = \App\Models\User::doesntHave('customer')
            ->inRandomOrder()
            ->get();

        if ($users->isEmpty()) {
            return;
        }

        foreach ($users as $user) {
            Customer::create([
                'user_id' => $user->id,
                'phone' => fake()->phoneNumber(),
                'tax_id' => substr(fake()->ean13(), 0, 12),
                'is_phone_verified' => fake()->boolean(),
                'is_email_verified' => fake()->boolean(),
            ])->save();
        }
    }
}
