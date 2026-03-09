import React, {useEffect, useState} from "react";
import {useAuthForm} from "@/hooks/use-auth-form";
import type {RegisterCredentials} from "@/types/auth-form";

interface RegisterFormProps {
    changeTab: () => void;
}

export function RegisterForm({
                                 changeTab,
                             }: RegisterFormProps) {
    const {register, isLoading, error, fieldError, clearErrors} = useAuthForm();

    const [credentials, setCredentials] = useState<RegisterCredentials>({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
        newsletter: false,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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
            await register(credentials);
        } catch {
            // errors handled by store
        }
    };

    return (
        <div className="card shadow-sm border-s-gray-100 h-100">
            <div className="card-body p-4 p-md-5">
                <h2 className="text-center fw-bold mb-4" style={{color: "#1a6fbf"}}>
                    Create an Account
                </h2>

                {error && (
                    <div className="alert alert-danger py-2" role="alert">
                        <i className="bi bi-exclamation-circle me-2"/>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} noValidate>
                    {/* Full Name */}
                    <div className="mb-3">
                        <label htmlFor="register-name" className="form-label fw-medium">
                            Full Name
                        </label>
                        <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <i className="bi bi-person text-muted"/>
              </span>
                            <input
                                id="register-name"
                                type="text"
                                name="name"
                                className={`form-control border-start-0 ps-0 ${
                                    fieldError("name") ? "is-invalid" : ""
                                }`}
                                placeholder="Full Name"
                                value={credentials.name}
                                onChange={handleChange}
                                required
                                autoComplete="name"
                            />
                            {fieldError("name") && (
                                <div className="invalid-feedback">{fieldError("name")}</div>
                            )}
                        </div>
                    </div>

                    {/* Email */}
                    <div className="mb-3">
                        <label htmlFor="register-email" className="form-label fw-medium">
                            Email Address
                        </label>
                        <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <i className="bi bi-envelope text-muted"/>
              </span>
                            <input
                                id="register-email"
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
                        <label htmlFor="register-password" className="form-label fw-medium">
                            Password
                        </label>
                        <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <i className="bi bi-lock text-muted"/>
              </span>
                            <input
                                id="register-password"
                                type={showPassword ? "text" : "password"}
                                name="password"
                                className={`form-control border-start-0 border-end-0 ps-0 ${
                                    fieldError("password") ? "is-invalid" : ""
                                }`}
                                placeholder="Password"
                                value={credentials.password}
                                onChange={handleChange}
                                required
                                autoComplete="new-password"
                            />
                            <button
                                type="button"
                                className="input-group-text bg-white"
                                onClick={() => setShowPassword((v) => !v)}
                                tabIndex={-1}
                            >
                                <i
                                    className={`bi ${
                                        showPassword ? "bi-eye-slash" : "bi-eye"
                                    } text-muted`}
                                />
                            </button>
                            {fieldError("password") && (
                                <div className="invalid-feedback">{fieldError("password")}</div>
                            )}
                        </div>
                    </div>

                    {/* Confirm Password */}
                    <div className="mb-3">
                        <label
                            htmlFor="register-confirm-password"
                            className="form-label fw-medium"
                        >
                            Confirm Password
                        </label>
                        <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <i className="bi bi-lock text-muted"/>
              </span>
                            <input
                                id="register-confirm-password"
                                type={showConfirmPassword ? "text" : "password"}
                                name="password_confirmation"
                                className={`form-control border-start-0 border-end-0 ps-0 ${
                                    fieldError("password_confirmation") ? "is-invalid" : ""
                                }`}
                                placeholder="Confirm Password"
                                value={credentials.password_confirmation}
                                onChange={handleChange}
                                required
                                autoComplete="new-password"
                            />
                            <button
                                type="button"
                                className="input-group-text bg-white"
                                onClick={() => setShowConfirmPassword((v) => !v)}
                                tabIndex={-1}
                            >
                                <i
                                    className={`bi ${
                                        showConfirmPassword ? "bi-eye-slash" : "bi-eye"
                                    } text-muted`}
                                />
                            </button>
                            {fieldError("password_confirmation") && (
                                <div className="invalid-feedback">
                                    {fieldError("password_confirmation")}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Newsletter */}
                    <div className="mb-4 form-check">
                        <input
                            id="newsletter"
                            type="checkbox"
                            name="newsletter"
                            className="form-check-input"
                            checked={credentials.newsletter}
                            onChange={handleChange}
                        />
                        <label htmlFor="newsletter" className="form-check-label text-muted">
                            Subscribe to our newsletter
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
                                Criando conta...
                            </>
                        ) : (
                            "Register"
                        )}
                    </button>
                </form>

                <p className="text-center text-muted mt-3 mb-0">
                    Already have an account?{" "}
                    <button
                        type="button"
                        className="btn btn-link p-0 text-decoration-none"
                        style={{color: "#1a6fbf"}}
                        onClick={changeTab}
                    >
                        Login here
                    </button>
                </p>
            </div>
        </div>
    );
}
