import {useCallback} from "react";
import {useAuthFormStore} from "@/stores/auth-form-store";
import type {AuthForm} from "@/types/auth-form";

export function useAuthForm() {
    const {
        user,
        token,
        isAuthenticated,
        isLoading,
        error,
        validationErrors,
        login,
        register,
        logout,
        fetchUser,
        clearErrors,
    } = useAuthFormStore();

    const handleLogin = useCallback(
        async (credentials: AuthForm.LoginCredentials) => {
            await login(credentials);
        },
        [login]
    );

    const handleRegister = useCallback(
        async (credentials: AuthForm.RegisterCredentials) => {
            await register(credentials);
        },
        [register]
    );

    const handleLogout = useCallback(async () => {
        await logout();
    }, [logout]);

    const fieldError = useCallback(
        (field: string): string | undefined => {
            return validationErrors[field]?.[0];
        },
        [validationErrors]
    );

    return {
        user,
        token,
        isAuthenticated,
        isLoading,
        error,
        validationErrors,
        fieldError,
        login: handleLogin,
        register: handleRegister,
        logout: handleLogout,
        fetchUser,
        clearErrors,
    };
}
