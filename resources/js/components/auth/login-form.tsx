import React, {useEffect, useState} from "react";
import {useAuthForm} from "@/hooks/use-auth-form";
import type {LoginCredentials} from "@/types/auth-form";
import {Link} from "@inertiajs/react";

interface LoginFormProps {
    onForgotPassword?: () => void;
    changeTab: () => void;
}

export function LoginForm({
                              changeTab,
                              onForgotPassword,
                          }: LoginFormProps) {
    const {login, isLoading, error, fieldError, clearErrors} = useAuthForm();

    const [credentials, setCredentials] = useState<LoginCredentials>({
        email: "",
        password: "",
        remember: false,
    });

    useEffect(() => {
        clearErrors();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value, type, checked} = e.target;
        setCredentials((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await login(credentials);
        } catch {
            // errors handled by store
        }
    };

    return (
        <div className="card shadow-sm border-s-gray-100 h-100">
            <div className="card-body p-4 p-md-5">
                <h2 className="text-center fw-bold mb-4" style={{color: "#1a6fbf"}}>
                    Login
                </h2>

                {error && (
                    <div className="alert alert-danger py-2" role="alert">
                        <i className="bi bi-exclamation-circle me-2"/>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} noValidate>
                    {/* Email */}
                    <div className="mb-3">
                        <label htmlFor="login-email" className="form-label fw-medium">
                            Email Address
                        </label>
                        <div className="input-group">
                            <span className="input-group-text bg-white border-end-0">
                                <i className="bi bi-person text-muted"/>
                            </span>
                            <input
                                id="login-email"
                                type="email"
                                name="email"
                                className={`form-control border-start-0 ps-0 ${
                                    fieldError("email") ? "is-invalid" : ""
                                }`}
                                placeholder="Email Address"
                                value={credentials.email}
                                onChange={handleChange}
                                required
                                autoComplete="email"
                            />
                            {fieldError("email") && (
                                <div className="invalid-feedback">{fieldError("email")}</div>
                            )}
                        </div>
                    </div>

                    {/* Password */}
                    <div className="mb-3">
                        <div>
                            <label htmlFor="login-password" className="form-label fw-medium">
                                Password
                            </label>
                            <div className="input-group">
                                <span className="input-group-text bg-white border-end-0">
                                    <i className="bi bi-lock text-muted"/>
                                </span>
                                <input
                                    id="login-password"
                                    type="password"
                                    name="password"
                                    className={`form-control border-start-0 ps-0 ${
                                        fieldError("password") ? "is-invalid" : ""
                                    }`}
                                    placeholder="Password"
                                    value={credentials.password}
                                    onChange={handleChange}
                                    required
                                    autoComplete="current-password"
                                />
                            </div>
                            {/* Forgot Password */}
                            <div className="text-start mt-3">
                                <button
                                    type="button"
                                    className="btn btn-link p-0 text-decoration-none text-sm-start font-light text-sm"
                                    style={{color: "#1a6fbf"}}
                                    onClick={onForgotPassword}
                                >
                                    Forgot Password?
                                </button>
                            </div>

                            {fieldError("password") && (
                                <div className="invalid-feedback">{fieldError("password")}</div>
                            )}
                        </div>
                    </div>

                    {/* Remember Me */}
                    <div className="mb-4 form-check">
                        <input
                            id="remember"
                            type="checkbox"
                            name="remember"
                            className="form-check-input"
                            checked={credentials.remember}
                            onChange={handleChange}
                        />
                        <label htmlFor="remember" className="form-check-label text-muted">
                            Remember Me
                        </label>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="btn btn-primary w-100 py-2 fw-semibold"
                        style={{backgroundColor: "#1a6fbf", borderColor: "#1a6fbf"}}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <>
                                <span
                                    className="spinner-border spinner-border-sm me-2"
                                    role="status"
                                    aria-hidden="true"
                                />
                                Entrando...
                            </>
                        ) : (
                            "Login"
                        )}
                    </button>
                </form>

                {/* Register */}
                <div className="text-center mt-3">
                    <button
                        type="button"
                        className="btn btn-link p-0 text-decoration-none text-sm-start font-light text-sm"
                        style={{color: "#1a6fbf"}}
                        onClick={changeTab}
                    >
                        Register here
                    </button>
                </div>

                {/* Divider */}
                <div className="d-flex align-items-center my-3">
                    <hr className="flex-grow-1"/>
                    <span className="px-3 text-muted small">Or login with</span>
                    <hr className="flex-grow-1"/>
                </div>

                {/* Social Login */}
                <div className="d-flex justify-content-center gap-3">
                    <Link
                        href="/auth/google"
                        className="btn btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center"
                        style={{width: 44, height: 44}}
                        title="Login com Google"
                    >
                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                fill="#4285F4"
                            />
                            <path
                                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                fill="#34A853"
                            />
                            <path
                                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                fill="#FBBC05"
                            />
                            <path
                                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                fill="#EA4335"
                            />
                        </svg>
                    </Link>

                    <Link
                        href="/auth/facebook"
                        className="btn btn-primary rounded-circle d-flex align-items-center justify-content-center"
                        style={{
                            width: 44,
                            height: 44,
                            backgroundColor: "#1877f2",
                            borderColor: "#1877f2",
                        }}
                        title="Login com Facebook"
                    >
                        <i className="bi bi-facebook text-white" style={{fontSize: 18}}/>
                    </Link>
                </div>

                <p className="text-center text-muted small mt-4 d-md-none">
                    Não tem uma conta?{" "}
                    <button
                        type="button"
                        className="btn btn-link p-0 small"
                        style={{color: "#1a6fbf"}}
                        onClick={changeTab}
                    >
                        Criar conta
                    </button>
                </p>
            </div>
        </div>
    );
}
