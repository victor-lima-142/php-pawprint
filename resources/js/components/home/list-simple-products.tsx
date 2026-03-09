import {Row} from "react-bootstrap";
import {DetailedProduct} from "@/types/base";
import {HomePage} from "@/types/home-page";
import {Categories} from "@/types/categories-page";
import ProductSimpleCard from "@/components/product/product-simple-card.tsx";

export default function ListSimpleProducts({products}: {
    products: DetailedProduct[] | HomePage.Product[] | Categories.Product[]
}) {
    return <Row className="g-2 mb-4 align-items-stretch h-100">
        {products.map((product, key) => <ProductSimpleCard product={product} key={product.id + key}/>)}
    </Row>;
}
