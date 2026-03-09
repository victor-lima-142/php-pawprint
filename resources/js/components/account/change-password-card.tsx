import React from "react"
import {Button, Card, Form} from "react-bootstrap"
import {useAccountStore} from "@/stores/account-store"
import api from "@/lib/axios.ts";
import {useToastStore} from "@/stores/toast-store.ts";

const ChangePasswordCard: React.FC = () => {
    const {passwordForm, setPasswordField, resetPasswordForm} = useAccountStore()
    const {addToast} = useToastStore();
    console.log(passwordForm)
    const handleSave = async () => {
        if (passwordForm.newPassword !== passwordForm.confirm) {
            addToast("Passwords don't match.", "warning")
            return
        }
        if (passwordForm.current.length < 6) {
            addToast("Current password must be at least 6 characters long.", "warning")
        }
        const response = await api.put(`/me/update-password`, {
            current_password: passwordForm.current,
            password: passwordForm.newPassword,
            password_confirmation: passwordForm.confirm
        })
        if (response.status != 200) {
            const message = response?.data?.message ?? "Something went wrong. Please try again later.";
            addToast(message, "danger")
            return
        } else {
            addToast("Password changed successfully.", "success")
        }
        resetPasswordForm();
    }

    return (
        <Card className="border-0 shadow-sm h-100">
            <Card.Body className="p-4">
                <Card.Title className="fw-bold mb-4" style={{fontSize: "1.1rem"}}>
                    Change Password
                </Card.Title>

                <Form.Group className="mb-3">
                    <Form.Control
                        type="password"
                        placeholder="Current password"
                        value={passwordForm.current}
                        onChange={(e) => setPasswordField("current", e.target.value)}
                        className="border-0 shadow-sm"
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Control
                        type="password"
                        placeholder="New password"
                        value={passwordForm.newPassword}
                        onChange={(e) => setPasswordField("newPassword", e.target.value)}
                        className="border-0 shadow-sm"
                    />
                </Form.Group>

                <Form.Group className="mb-4">
                    <Form.Control
                        type="password"
                        placeholder="Confirm password"
                        value={passwordForm.confirm}
                        onChange={(e) => setPasswordField("confirm", e.target.value)}
                        className="border-0 shadow-sm"
                    />
                </Form.Group>

                <Button
                    variant="primary"
                    className="w-100 fw-semibold"
                    style={{backgroundColor: "#2d8de0", border: "none"}}
                    onClick={handleSave}
                >
                    Save
                </Button>
            </Card.Body>
        </Card>
    )
}

export default ChangePasswordCard
