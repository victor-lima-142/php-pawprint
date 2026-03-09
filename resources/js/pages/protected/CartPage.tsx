import {useEffect} from "react";
import {useCartActions} from "@/hooks/use-cart.ts";
import type {CartPage} from "@/types/cart-page";
import CartItemsList from "@/components/cart/cart-items-list.tsx";
import CartSummary from "@/components/cart/cart-summary.tsx";

export default function CartPage(props: CartPage.PageProps) {
    const {updateCart} = useCartActions();

    useEffect(() => {
        updateCart(props?.items);
    }, []);

    return <div className="container px-5 py-4" style={{minHeight: "70vh"}}>
        <section className="d-flex justify-content-center gap-3">
            <CartItemsList cart_id={props.cart_id}/>
            <CartSummary/>
        </section>
    </div>
}
