import {ApiError, DetailedProduct} from "@/types/base";

export namespace CartPage {
    export type PageProps = {
        errors: ApiError
        cart_id: string
        items: Item[]
    }

    export interface Item {
        id: string
        customer_cart_id: string
        product_id: string
        product_variant_id: any
        applied_promotion_id: any
        quantity: number
        created_at: string
        updated_at: string
        product: Product
        product_variant: any
    }

    export type CartItem = Item;

    export type Product = DetailedProduct & {
        created_at: string
        updated_at: string
    }

}
