import React from "react"
import {ListGroup} from "react-bootstrap"
import {useAccountStore} from "@/stores/account-store"
import type {AccountPage} from "@/types/account-page"
import {useAuthForm} from "@/hooks/use-auth-form.ts";

interface SidebarItem {
    key: AccountPage.AccountSection
    label: string
}

const items: SidebarItem[] = [
    {key: "dashboard", label: "Dashboard"},
    {key: "orders", label: "Orders"},
    {key: "addresses", label: "Addresses"},
    {key: "payment-methods", label: "Payment Methods"},
    {key: "account-details", label: "Account Details"},
    {key: "security", label: "Security"},
]

const AccountSidebar: React.FC = () => {
    const {activeSection, setActiveSection} = useAccountStore()
    const {logout} = useAuthForm();
    return (
        <div className="account-sidebar">
            <div className="sidebar-header px-3 py-3">
                <h6 className="fw-bold mb-0" style={{color: "#1a6eb5"}}>
                    My Account
                </h6>
            </div>
            <ListGroup variant="flush" className="sidebar-list">
                {items.map((item) => (
                    <ListGroup.Item
                        key={item.key}
                        action
                        active={activeSection === item.key}
                        onClick={() => setActiveSection(item.key)}
                        className="border-0 sidebar-item"
                        style={{
                            cursor: "pointer",
                            backgroundColor:
                                activeSection === item.key ? "#2d8de0" : "transparent",
                            color: activeSection === item.key ? "#fff" : "#444",
                            fontWeight: activeSection === item.key ? "500" : "400",
                        }}
                    >
                        {item.label}
                    </ListGroup.Item>
                ))}
                <ListGroup.Item
                    action
                    className="border-0 sidebar-item"
                    style={{cursor: "pointer", color: "#444"}}
                    onClick={async () => logout()}
                >
                    Logout
                </ListGroup.Item>
            </ListGroup>
        </div>
    )
}

export default AccountSidebar
