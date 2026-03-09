import {Button, Card, Col} from "react-bootstrap";
import {useCartActions} from "@/hooks/use-cart.ts";
import type {HomePage} from "@/types/home-page";
import {useIsAuthenticated} from "@/hooks/use-auth.ts";
import {Link, router} from "@inertiajs/react";
import RatingStars from "@/components/product/rating-stars.tsx";
import type {DetailedProduct} from "@/types/base";
import {useCurrency} from "@/hooks/use-currency.ts";

export default function ProductSimpleCard({product}: { product: HomePage.Product | DetailedProduct }) {
    const {addItem: _addItem} = useCartActions();
    const isAuthenticated = useIsAuthenticated();
    const addItem = async () => {
        if (isAuthenticated) {
            await _addItem(product, 1, undefined)
        } else {
            router.visit(`/auth?fallback=/product/${product.id}`)
        }
    }
    const formatter = useCurrency();

    return (
        <Col xs={12} sm={6} md={4} lg={3} className="h-100 d-flex border-0 mb-1 bg-transparent p-2">
            <Card className="border-0 shadow-sm h-100 text-center bg-white cursor-pointer">
                <Link href={`/product/${product.id}`}>
                    <Card.Img src={(product as any)?.image ?? (product as any)?.cover_image_1} alt={product.name}
                              className="card-img-top" style={{
                        width: "100%", height: "auto", objectFit: "contain", objectPosition: "center"
                    }}/>
                    <Card.Body className="border-top mt-2">
                        <Card.Title className="text-start text-dark-emphasis fw-bold">{product.name}</Card.Title>
                        <Card.Text
                            className="text-start text-dark-emphasis fw-bolder">{formatter(product.price)}</Card.Text>
                        <RatingStars rating={product.rating}/>
                    </Card.Body>
                </Link>
                <div className="px-2 pb-2">
                    <Button onClick={async e => {
                        e.preventDefault();
                        await addItem();
                    }} style={{borderRadius: 16}} variant="primary" className="w-100 shadow-sm">
                        <div className="d-flex justify-content-center align-items-center">
                            <i className="bi bi-cart-plus me-3"/>
                            {"Add to cart"}
                        </div>
                    </Button>
                </div>
            </Card>
        </Col>

    )
}
