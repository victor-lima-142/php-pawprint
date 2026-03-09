import {DetailedProduct, MetaData} from "@/types/base";

export namespace ProductPage {
    export type PageProps = {
        product: DetailedProduct
        related: MetaData<DetailedProduct>
    }
}
