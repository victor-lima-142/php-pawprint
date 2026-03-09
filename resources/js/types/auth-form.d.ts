export namespace AuthForm {
    export interface User {
        id: number;
        name: string;
        email: string;
        email_verified_at: string | null;
        created_at: string;
        updated_at: string;
    }

    export interface LoginCredentials {
        email: string;
        password: string;
        remember: boolean;
    }

    export interface RegisterCredentials {
        name: string;
        email: string;
        password: string;
        password_confirmation: string;
        newsletter: boolean;
    }

    export interface AuthResponse {
        user: User;
        token: string;
        message?: string;
    }

}
