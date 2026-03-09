import {ApiError, DetailedProduct} from "@/types/base";

export namespace AccountPage {
    export interface PageProps {
        errors: ApiError
        addresses: AccountAddress[]
        cart: AccountPageCart
        orders: any[]
        user: AccountUser
        methods: AccountMethod[]
    }

    export interface AccountUser {
        id: number
        name: string
        email: string
        email_verified_at: string
        created_at: string
        updated_at: string
        customer: AccountCustomer
    }

    export interface AccountMethod {
        id: string
        customer_id: string
        payment_method: string
        gateway: string
        card_brand: string
        card_last_four: string
        card_holder_name: string
        card_exp_month: number
        card_exp_year: number
        is_default: boolean
        created_at: string
        updated_at: string
        deleted_at: any
        card_cvv_token: string
    }


    export type AccountSection =
        | "dashboard"
        | "orders"
        | "addresses"
        | "payment-methods"
        | "account-details"
        | "security";

    export interface AccountCustomer {
        id: string
        user_id: number
        phone: string
        tax_id: string
        is_phone_verified: number
        is_email_verified: number
        created_at: string
        updated_at: string
    }

    export interface AccountAddress {
        id: string
        customer_id: string
        address: string
        city: string
        state: string
        country: string
        zip_code: string
        neighborhood: string
        created_at: string
        updated_at: string
        active?: boolean;
        default?: boolean;
    }

    export interface AccountPageCart {
        id: string
        customer_id: string
        is_active: number
        created_at: string
        updated_at: string
        items: AccountPageItem[]
    }

    export interface AccountPageItem {
        id: string
        customer_cart_id: string
        product_id: string
        product_variant_id: any
        applied_promotion_id: any
        quantity: number
        created_at: string
        updated_at: string
        product: AccountPageProduct
        product_variant: any
    }

    export type AccountPageProduct = DetailedProduct;

}






