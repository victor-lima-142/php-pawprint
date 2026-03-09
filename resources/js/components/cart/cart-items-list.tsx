import {useCartActions, useCartCount, useCartItems} from "@/hooks/use-cart.ts";
import {Button, Card, CardImg} from "react-bootstrap";
import {BiTrash} from "react-icons/bi";
import QuantityStepper from "@/components/cart/quantity-stepper.tsx";
import RatingStars from "@/components/product/rating-stars.tsx";
import {useCurrency} from "@/hooks/use-currency.ts";

export default function CartItemsList(props: { cart_id: string }) {
    const items = useCartItems();
    const {removeItem} = useCartActions();
    const count = useCartCount();
    const formatter = useCurrency();

    return <div className="col-12 col-md-9">
        <h1>{"Your Shopping Cart"}</h1>
        <p>{"Total Items: " + count}</p>
        <section className="d-flex justify-content-start w-100 select-none">
            <div className="col-12 d-flex justify-content-start">
                <div className={"col-12 col-md-4"}>{"Product"}</div>
                <div className={"col-12 col-md-2"}>{"Unit Price"}</div>
                <div className={"col-12 col-md-3 text-center"}>{"Quantity"}</div>
                <div className={"col-12 col-md-3"}>{"Subtotal"}</div>
            </div>
        </section>
        <section className="row row-cols-1 row-cols-md-3 g-2">
            {items.map(({id, product_id, quantity, product, product_variant_id}) => {
                return (
                    <div key={props.cart_id + id + product_id + product_variant_id} style={{width: "100%"}}
                         className="p-2">
                        <Card
                            className="d-flex flex-row border-0 align-items-center justify-content-start px-2 py-2 shadow-sm">
                            <div className={"col-12 col-md-4 d-flex align-items-center gap-2"}>
                                <CardImg variant="top" style={{width: "80px", height: "80px"}}
                                         src={product.cover_image_1}/>
                                <div>
                                    <Card.Title className="text-primary fs-6">{product.name}</Card.Title>
                                    <RatingStars rating={product.rating}/>
                                </div>
                            </div>
                            <div className={"col-12 col-md-2 fs-6"}>{formatter(product.price)}</div>
                            <div className={"col-12 col-md-3 fs-6 text-center"}>
                                <QuantityStepper product={product} quantity={quantity}/>
                            </div>
                            <div className={"col-12 col-md-2 fs-6"}>{formatter(quantity * product.price)}</div>
                            <div className={"col-12 col-md-2 fs-6"}>
                                <Button variant="outline-danger" onClick={() => removeItem(product.id)}>
                                    <BiTrash className="text-danger"/>
                                </Button>
                            </div>
                        </Card>
                    </div>
                );
            })}
        </section>
    </div>;
}
