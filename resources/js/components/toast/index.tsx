import React from "react";
import {Toast, ToastContainer as BSToastContainer} from "react-bootstrap";
import {useToastStore} from "@/stores/toast-store";

const ToastContainer: React.FC = () => {
    const {toasts, removeToast} = useToastStore();

    return (
        <BSToastContainer position="top-end" className="p-3" style={{zIndex: 9999}}>
            {toasts.map((toast) => (
                <Toast
                    key={toast.id}
                    bg={toast.variant}
                    onClose={() => removeToast(toast.id)}
                    autohide
                    delay={4000}
                >
                    <Toast.Header>
                        <strong className="me-auto">Notification</strong>
                    </Toast.Header>
                    <Toast.Body className={toast.variant === "danger" ? "text-white" : ""}>
                        {toast.message}
                    </Toast.Body>
                </Toast>
            ))}
        </BSToastContainer>
    );
};

export default ToastContainer;
