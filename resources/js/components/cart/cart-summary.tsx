import {Card} from "react-bootstrap";
import {useCartSummary} from "@/hooks/use-cart.ts";
import {Link} from "@inertiajs/react";
import {useCurrency} from "@/hooks/use-currency.ts";

export default function CartSummary() {
    const {total, discount, coupon, subtotal} = useCartSummary();
    const shipping = subtotal > 250 ? 0 : subtotal != 0 ? 10 : 0;
    const formatter = useCurrency();
    return (
        <div className="col-12 col-md-3 h-100">
            <Card className="h-100 border-0 shadow-sm">
                <Card.Header className="border-0 bg-white">
                    <Card.Title className="text-dark-subtl">
                        {"Cart Summary"}
                    </Card.Title>
                </Card.Header>
                <Card.Body>
                    <Card.Text className="text-sm d-flex justify-content-between align-items-center">
                        <span>{`Subtotal:`}</span>
                        <span>{formatter(subtotal)}</span>
                    </Card.Text>
                    <Card.Text className="text-sm d-flex justify-content-between align-items-center">
                        <span>{`Discounts:`}</span>
                        <span>{formatter(discount)}</span>
                    </Card.Text>
                    <Card.Text className="text-sm d-flex justify-content-between align-items-center">
                        <span>{`Shipping:`}</span>
                        <span>{formatter(shipping)}</span>
                    </Card.Text>
                    {!!coupon && <Card.Text className="text-sm">
                        {`Coupon: ${formatter(coupon.value)}`}
                    </Card.Text>}
                    <section className="d-flex justify-content-center">
                        <hr className="w-75 text-center align-self-center"/>
                    </section>
                    <Card.Text className="fw-bold d-flex justify-content-between align-items-center"
                               style={{fontSize: 20}}>
                        <span>{`Total:`}</span>
                        <span>{formatter(total + shipping)}</span>
                    </Card.Text>
                </Card.Body>
                <Card.Footer className="border-0 bg-light" style={{textAlign: "center"}}>
                    <Link href={"/checkout"} className={"btn btn-primary w-100"}>{"Checkout Now"}</Link>
                </Card.Footer>
            </Card>
        </div>
    );
}
