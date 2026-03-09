import {ApiError, DetailedProduct, MetaData} from "@/types/base";

export namespace CategoryPage {
    export interface PageProps {
        errors: ApiError
        category: Category
    }

    export interface Category {
        id: string
        name: string
        description: string
        image: string
        is_active: number
        parent_id: any
        created_at: string
        updated_at: string
        products_count: number
        products: Products
    }

    export type Products = MetaData<DetailedProduct & {
        pivot: Pivot
        created_at: string
        updated_at: string
    }, true>;

    export interface Pivot {
        category_id: string
        product_id: string
    }
}
