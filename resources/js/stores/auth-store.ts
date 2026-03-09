import {create} from "zustand";
import {devtools} from "zustand/middleware";
import api from "../lib/axios";
import {tokenStorage} from "../lib/token-storage";
import {useCartStore} from "./cart-store";
import {AuthForm} from "@/types/auth-form";
import {router} from "@inertiajs/react";

type User = AuthForm.AuthResponse["user"];

interface AuthState {
    user: User | null;
    loading: boolean;
    error: string | null;

    fetchUser: (fetchCart?: boolean) => Promise<void>;
    logout: () => Promise<void>;
    clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
    devtools(
        (set, get) => ({
            user: null,
            loading: false,
            error: null,

            fetchUser: async (fetchCart?: boolean) => {
                set({loading: true, error: null});
                try {
                    if (localStorage.getItem("auth_user")) {
                        const storage = localStorage.getItem("auth_user");
                        const data = storage ? JSON.parse(storage) : null;

                        if (data) {
                            set({user: data});
                            if (fetchCart === true || fetchCart === undefined) {
                                if (!useCartStore.getState().isInitialized) {
                                    await useCartStore.getState().fetchCart();
                                }
                            }
                        }
                    } else {
                        set({user: null});
                    }
                } catch {
                    set({user: null});
                } finally {
                    set({loading: false});
                }
            },

            logout: async () => {
                try {
                    set({loading: true});
                    get().clearError();

                    tokenStorage.clearAll();
                    localStorage.clear();
                    sessionStorage.clear();

                    await api.post("/logout");

                    set({user: null, loading: false});
                    useCartStore.setState({items: {}, coupon: null, couponError: null});

                    router.visit("/", {
                        method: 'get',
                        preserveState: false,
                        replace: true
                    });
                } catch (err) {
                    console.error(err);
                    set({loading: false});
                }
            },

            clearError: () => set({error: null}),
        })
    )
);
