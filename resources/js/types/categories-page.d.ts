import {ApiError, DetailedProduct} from "@/types/base";

export namespace Categories {
    export interface PageProps {
        errors: ApiError
        data: Data[]
        meta: Meta
        filters: any[]
    }

    export interface Data {
        id: string
        name: string
        description: string
        count: number
        products: Product[]
    }

    export type Product = DetailedProduct & {
        created_at: string
        updated_at: string
        pivot: Pivot
    }

    export interface Pivot {
        category_id: string
        product_id: string
    }
}
