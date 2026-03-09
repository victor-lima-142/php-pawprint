import {MetaData} from "@/types/base";

export namespace HomePage {
    export type PageProps = {
        products: Products,
        categories: Category[],
    }

    export type Products = MetaData<Product>

    export type Product = {
        id: string
        name: string
        price: string
        image: string
        rating: number
    }

    export type Category = {
        id: string
        label: string
        icon: string
        bgColor: string
        iconColor: string
        borderColor: string
        order: number
    }
}
