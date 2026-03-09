import {Button, Stack} from "react-bootstrap";
import type {CartPage} from "@/types/cart-page";
import {useCartActions} from "@/hooks/use-cart.ts";

type QuantityStepperProps = {
    product: CartPage.Product,
    quantity?: number,
}

export default function QuantityStepper({product, quantity = 1}: QuantityStepperProps) {
    const {incrementItem, removeItem, decrementItem} = useCartActions();
    const decrement = async (): Promise<void> => {
        if (quantity === 1) {
            await removeItem(product.id);
        } else {
            await decrementItem(product.id);
        }
    };
    const increment = async (): Promise<void> => {
        await incrementItem(product.id);
    };

    return (
        <Stack
            direction="horizontal"
            className="border border-secondary-subtle rounded-3 bg-white shadow-sm overflow-hidden d-inline-flex"
        >
            <Button
                variant="light"
                onClick={decrement}
                disabled={quantity === 0}
                aria-label="Diminuir"
                className="border-0 rounded-0 text-secondary fw-light fs-5 px-3 py-2"
            >
                −
            </Button>

            <div
                className="border-start border-end border-secondary-subtle px-3 py-2 text-dark fw-semibold fs-6 text-center">
                {quantity}
            </div>

            <Button
                variant="light"
                onClick={increment}
                aria-label="Aumentar"
                className="border-0 rounded-0 text-secondary fw-light fs-5 px-3 py-2"
            >
                +
            </Button>
        </Stack>
    );
}
