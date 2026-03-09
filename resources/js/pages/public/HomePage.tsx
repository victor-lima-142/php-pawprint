import HomeCarousel from "@/components/home/carousel.tsx";
import ShopByCategory from "@/components/home/categories.tsx";
import OfferBanner from "@/components/home/offer-banner.tsx";
import type {HomePage} from "@/types/home-page";
import ListSimpleProducts from "@/components/home/list-simple-products.tsx";

export default function HomePage({products, categories}: HomePage.PageProps) {
    return (
        <>
            <HomeCarousel/>
            <section className="py-2 container mx-auto mt-3">
                <h1 className={"text-primary fs-3 text-center fw-bold"}>{"Featured Products"}</h1>
                <hr className="w-25 mx-auto border-2 border-primary opacity-100"/>
            </section>
            <section className="py-2 container mx-auto">
                <ListSimpleProducts products={products.data}/>
                <br/>
                <div className="mt-5">
                    <ShopByCategory categories={categories}/>
                </div>
                <br/>
                <div>
                    <OfferBanner/>
                </div>
            </section>
        </>
    )
}
