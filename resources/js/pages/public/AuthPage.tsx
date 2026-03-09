import React, {useState} from "react";
import {LoginForm} from "@/components/auth/login-form.tsx";
import {RegisterForm} from "@/components/auth/register-form.tsx";

type ActiveTab = "login" | "register";

interface AuthPageProps {
    defaultTab?: ActiveTab;
}

export default function AuthPage({
                                     defaultTab = "login",
                                 }: AuthPageProps) {
    const [activeTab, setActiveTab] = useState<ActiveTab>(defaultTab);

    const changeTab = () => setActiveTab(activeTab === "login" ? "register" : "login");

    return (
        <div className="container py-3">
            <div className="row g-4 justify-content-center">
                {activeTab === "login" && <div
                    className={`col-12 col-md-6 col-lg-5`}
                >
                    <LoginForm
                        changeTab={changeTab}
                        onForgotPassword={() => (window.location.href = "/forgot-password")}
                    />
                </div>}
                {activeTab !== "login" && <div
                    className={`col-12 col-md-6 col-lg-5`}
                >
                    <RegisterForm
                        changeTab={changeTab}
                    />
                </div>}
            </div>
        </div>
    );
}
