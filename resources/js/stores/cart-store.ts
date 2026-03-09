import {create} from "zustand";
import {devtools} from "zustand/middleware";
import {immer} from "zustand/middleware/immer";
import api from "@/lib/axios.ts";
import type {CartPage} from "@/types/cart-page";
import type {HomePage} from "@/types/home-page";
import {DetailedProduct} from "@/types/base";

export interface Coupon {
    code: string;
    type: "percentage" | "fixed";
    value: number;
    minOrderValue?: number;
}

export interface CartState {
    items: Record<string, CartPage.CartItem>;
    coupon: Coupon | null;
    couponError: string | null;
    isLoading: boolean;

    isInitialized: boolean;

    fetchCart: () => Promise<void>;
    updateCart: (items: CartPage.PageProps["items"]) => void;
    addItem: (product: CartPage.Product | HomePage.Product | DetailedProduct, quantity?: number, variantId?: string) => Promise<void>;
    removeItem: (productId: string) => Promise<void>;
    updateQuantity: (productId: string, quantity: number) => Promise<void>;
    incrementItem: (productId: string) => Promise<void>;
    decrementItem: (productId: string) => Promise<void>;
    clearCart: () => Promise<void>;

    toggleSelectItem: (productId: string) => void;
    selectAllItems: () => void;
    deselectAllItems: () => void;
    checkoutSelected: () => CartPage.CartItem[];

    validateCoupon: (code: string) => Promise<void>;
    removeCoupon: () => void;
}

export const useCartStore = create<CartState>()(
    devtools(
        immer((set, get) => ({
            items: {},
            coupon: null,
            couponError: null,
            isLoading: false,
            isInitialized: false,

            updateCart: (items) => {
                set({isLoading: true});
                try {
                    set((state) => {
                        if (items) {
                            const newItems: Record<string, CartPage.CartItem> = {};
                            items.forEach((item: any) => {
                                newItems[item.product_id] = {
                                    ...item,
                                    id: item.id,
                                    product: item.product,
                                    quantity: item.quantity
                                    //selected: false,
                                };
                            });
                            state.items = newItems;
                        }
                    });
                } catch (error) {
                    console.error("Error updating cart:", error);
                } finally {
                    set({isLoading: false});
                }
            },

            fetchCart: async () => {
                set({isLoading: true});
                try {
                    const {data} = await api.get("/cart/info");
                    set((state) => {
                        const newItems: Record<string, CartPage.CartItem> = {};
                        data.items.forEach((item: any) => {
                            newItems[item.product_id] = {
                                ...item,
                                id: item.id,
                                product: item.product,
                                quantity: item.quantity
                                //selected: false,
                            };
                        });
                        state.items = newItems;
                        state.isInitialized = true;
                    });
                } catch (error) {
                    console.error("Error fetching cart:", error);
                } finally {
                    set({isLoading: false});
                }
            },

            addItem: async (product, quantity = 1, variantId = undefined) => {
                set({isLoading: true});
                try {
                    const {data} = await api.post("/cart/items", {
                        product_id: product.id,
                        product_variant_id: variantId,
                        quantity: quantity
                    });

                    set((state) => {
                        const existing = state.items[product.id];
                        if (existing) {
                            existing.quantity = data.item.quantity;
                        } else {
                            state.items[product.id] = {
                                ...data.item,
                                product,
                                quantity: data.item.quantity,
                                // selected: false,
                            };
                        }
                    });
                } catch (error) {
                    console.error("Error adding item:", error);
                } finally {
                    set({isLoading: false});
                }
            },

            removeItem: async (productId) => {
                const item = get().items[productId];
                if (!item) return;

                set({isLoading: true});
                try {
                    await api.delete(`/cart/items/${item.id}`);
                    set((state) => {
                        delete state.items[productId];
                    });
                } catch (error) {
                    console.error("Error removing item:", error);
                } finally {
                    set({isLoading: false});
                }
            },

            updateQuantity: async (productId, quantity) => {
                const item = get().items[productId];
                if (!item) return;

                if (quantity <= 0) {
                    await get().removeItem(productId);
                    return;
                }

                set({isLoading: true});
                try {
                    const {data} = await api.put(`/cart/items/${item.id}`, {
                        quantity: quantity
                    });
                    set((state) => {
                        state.items[productId].quantity = data.item.quantity;
                        state.isInitialized = true;
                    });
                } catch (error) {
                    console.error("Error updating quantity:", error);
                } finally {
                    set({isLoading: false});
                }
            },

            incrementItem: async (productId) => {
                const item = get().items[productId];
                if (item) await get().updateQuantity(productId, item.quantity + 1);
            },

            decrementItem: async (productId) => {
                const item = get().items[productId];
                if (item) await get().updateQuantity(productId, item.quantity - 1);
            },

            clearCart: async () => {
                set({isLoading: true});
                try {
                    await api.delete("/cart");
                    set((state) => {
                        state.items = {};
                        state.coupon = null;
                        state.couponError = null;
                    });
                } catch (error) {
                    console.error("Error cleaning cart:", error);
                } finally {
                    set({isLoading: false});
                }
            },

            toggleSelectItem: (productId) => {
                set((state) => {
                    const item = state.items[productId];
                    if (item) {
                        //item.selected = !item.selected;
                    }
                });
            },

            selectAllItems: () => {
                set((state) => {
                    Object.values(state?.items)?.forEach((item) => {
                        //item.selected = true;
                    });
                });
            },

            deselectAllItems: () => {
                set((state) => {
                    Object.values(state?.items)?.forEach((item) => {
                        //item.selected = false;
                    });
                });
            },

            checkoutSelected: () => {
                const selected = Object.values(get().items).filter((item) => {
                    //return item.selected;
                    return true;
                });
                return selected;
            },

            validateCoupon: async (code) => {
                set({isLoading: true, couponError: null});
                try {
                    const {data} = await api.post("/cart/coupon", {code});
                    set((state) => {
                        state.coupon = data.coupon;
                        state.couponError = null;
                    });
                } catch (error: any) {
                    set((state) => {
                        state.couponError = error.response?.data?.error || "Erro ao validar cupom.";
                        state.coupon = null;
                    });
                } finally {
                    set({isLoading: false});
                }
            },

            removeCoupon: () => {
                set((state) => {
                    state.coupon = null;
                    state.couponError = null;
                });
            },
        })),
        {name: "CartStore"}
    ),
);
