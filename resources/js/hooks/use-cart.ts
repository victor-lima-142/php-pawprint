import {useCartStore} from "@/stores/cart-store.ts";
import {useShallow} from "zustand/react/shallow";

export const useCartItems = () =>
    useCartStore(useShallow((s) => Object.values(s.items)));

export const useCartCount = () =>
    useCartStore((s) =>
        Object.values(s.items).reduce((acc, item) => acc + item.quantity, 0)
    );

export const useCartSubtotal = () =>
    useCartStore((s) =>
        Object.values(s.items).reduce(
            (acc, item) => acc + Number(item.product.price) * item.quantity,
            0
        )
    );

export const useActiveCoupon = () => useCartStore((s) => s.coupon);

export const useCouponError = () => useCartStore((s) => s.couponError);

export const useCouponDiscount = () => {
    const subtotal = useCartSubtotal();
    const coupon = useActiveCoupon();

    if (!coupon) return 0;
    if (coupon.type === "percentage") return (subtotal * coupon.value) / 100;
    return Math.min(coupon.value, subtotal);
};

export const useCartTotal = () => {
    const subtotal = useCartSubtotal();
    const discount = useCouponDiscount();
    return Math.max(0, subtotal - discount);
};

export const useCartSummary = () => {
    const coupon = useActiveCoupon();

    const subtotal = useCartSubtotal();
    const discount = useCouponDiscount();
    const total = useCartTotal();
    const count = useCartCount();

    const items = useCartItems();

    return {items, count, subtotal, discount, total, coupon};
};

export const useSelectedItems = () =>
    useCartStore(useShallow((s) =>
        Object.values(s.items).filter((item) => true)
    ));

export const useSelectedSubtotal = () =>
    useCartStore((s) =>
        Object.values(s.items)
            .filter((item) => true)
            .reduce((acc, item) => acc + Number(item.product.price) * item.quantity, 0)
    );

export const useIsInCart = (productId: string) =>
    useCartStore((s) => Boolean(s.items[productId]));

export const useItemQuantity = (productId: string) =>
    useCartStore((s) => s.items[productId]?.quantity ?? 0);

export const useCartActions = () =>
    useCartStore(
        useShallow((s) => ({
            addItem: s.addItem,
            fetchCart: s.fetchCart,
            removeItem: s.removeItem,
            updateQuantity: s.updateQuantity,
            incrementItem: s.incrementItem,
            decrementItem: s.decrementItem,
            clearCart: s.clearCart,
            toggleSelectItem: s.toggleSelectItem,
            selectAllItems: s.selectAllItems,
            deselectAllItems: s.deselectAllItems,
            checkoutSelected: s.checkoutSelected,
            updateCart: s.updateCart,
            removeCoupon: s.removeCoupon,
            validateCoupon: s.validateCoupon,
        }))
    );
