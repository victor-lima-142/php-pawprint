import type {CategoryPage} from "@/types/category";
import {Container} from "react-bootstrap";
import OfferBanner from "@/components/home/offer-banner.tsx";
import ListSimpleProducts from "@/components/home/list-simple-products.tsx";

export default function CategoryPage({category}: CategoryPage.PageProps) {
    return (
        <Container>
            <section className="pt-4 pb-2 mx-auto">
                <h1 className={"text-primary fs-3 text-center fw-bold"}>{category.name}</h1>
                <hr className="w-25 mx-auto border-2 border-primary opacity-100"/>
            </section>
            <section className="my-2">
                <span style={{fontSize: ".9rem"}}>{category.description}</span>
            </section>
            <section className="py-2 mx-auto">
                <ListSimpleProducts products={category.products.data}/>
                <br/>
                <div>
                    <OfferBanner/>
                </div>
            </section>
        </Container>
    )
}
