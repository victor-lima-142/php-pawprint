import {create} from "zustand";
import api from "@/lib/axios";
import type {AuthForm} from "@/types/auth-form";
import type {ApiError} from "@/types/base";
import {router} from "@inertiajs/react";
import {useAuthStore} from "@/stores/auth-store.ts";

interface AuthFormState {
    user: AuthForm.User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
    validationErrors: Record<string, string[]>;

    login: (credentials: AuthForm.LoginCredentials) => Promise<void>;
    register: (credentials: AuthForm.RegisterCredentials) => Promise<void>;
    logout: () => Promise<void>;
    fetchUser: () => Promise<void>;
    clearErrors: () => void;
    setError: (error: string | null) => void;
}

export const useAuthFormStore = create<AuthFormState>()(
    (set, get) => ({
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
        validationErrors: {},

        login: async (credentials: AuthForm.LoginCredentials) => {
            set({isLoading: true, error: null, validationErrors: {}});
            try {
                const {data} = await api.post<AuthForm.AuthResponse>("/login", credentials);
                localStorage.setItem("auth_token", data.token);
                localStorage.setItem("auth_user", JSON.stringify(data.user));
                set({
                    user: data.user,
                    token: data.token,
                    isAuthenticated: true,
                    isLoading: false,
                });
                router.visit("/", {method: "get", replace: true, preserveState: true});
            } catch (err: unknown) {
                const error = err as { response?: { data?: ApiError } };
                const message = error.response?.data?.message ?? "Invalid Credentials.";
                const validationErrors = error.response?.data?.errors ?? {};
                set({isLoading: false, error: message, validationErrors});
                throw err;
            }
        },

        register: async (credentials: AuthForm.RegisterCredentials) => {
            set({isLoading: true, error: null, validationErrors: {}});
            try {
                const {data} = await api.post<AuthForm.AuthResponse>("/register", credentials);
                localStorage.setItem("auth_token", data.token);
                localStorage.setItem("auth_user", JSON.stringify(data.user));
                set({
                    user: data.user,
                    token: data.token,
                    isAuthenticated: true,
                    isLoading: false,
                });
                router.visit("/", {method: "get", replace: true, preserveState: true});
            } catch (err: unknown) {
                const error = err as { response?: { data?: ApiError } };
                const message = error.response?.data?.message ?? "Erro ao criar conta.";
                const validationErrors = error.response?.data?.errors ?? {};
                set({isLoading: false, error: message, validationErrors});
                throw err;
            }
        },

        logout: async () => {
            await useAuthStore.getState().logout();
        },

        fetchUser: async () => {
            const {token} = get();
            if (!token) return;
            set({isLoading: true});
            try {
                const {data} = await api.get<AuthForm.User>("/auth/user");
                set({user: data, isAuthenticated: true, isLoading: false});
            } catch {
                localStorage.removeItem("auth_token");
                set({
                    user: null,
                    token: null,
                    isAuthenticated: false,
                    isLoading: false,
                });
            }
        },

        clearErrors: () => set({error: null, validationErrors: {}}),
        setError: (error) => set({error}),
    })
);
