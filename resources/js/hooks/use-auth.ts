import {useEffect} from "react";
import {useAuthStore} from "../stores/auth-store";
import {useToastStore} from "../stores/toast-store";

export const useAuthInit = () => {
    const fetchUser = useAuthStore((state) => state.fetchUser);
    const loading = useAuthStore((state) => state.loading);

    useEffect(() => {
        fetchUser();
    }, []);

    return {loading};
};
export const useLogout = () => {
    const logout = useAuthStore((state) => state.logout);
    const addToast = useToastStore((state) => state.addToast);

    return async () => {
        await logout();
        addToast("You have been logged out.", "info");
    };
};

export const useCurrentUser = () => {
    return useAuthStore((state) => state.user);
};

export const useIsAuthenticated = () => {
    const fetchUser = useAuthStore((state) => state.fetchUser);

    useEffect(() => {
        fetchUser(false);
    }, []);
    return useAuthStore((state) => state.user !== null);
};
