let accessToken: string | null = null;

export const tokenStorage = {
    getAccessToken: () => accessToken,
    setAccessToken: (token: string) => {
        accessToken = token;
    },
    clearAccessToken: () => {
        accessToken = null;
    },

    getRefreshToken: () => localStorage.getItem("refresh_token"),
    setRefreshToken: (token: string) => localStorage.setItem("refresh_token", token),
    clearRefreshToken: () => localStorage.removeItem("refresh_token"),

    clearAll: () => {
        accessToken = null;
        localStorage.removeItem("refresh_token");
    },
};
