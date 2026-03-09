import React, { useState } from "react"
import { Badge, Button, Card, Collapse } from "react-bootstrap"
import { useAccountStore } from "@/stores/account-store"
import { usePaymentMethodStore } from "@/stores/payment-method-store"
import { AccountPage } from "@/types/account-page"
import PaymentMethodForm from "@/components/account/payment-method-form"

const PaymentMethodsCard: React.FC = () => {
    const { data, handleDeleteCard } = useAccountStore()
    const { setMethod, reset } = usePaymentMethodStore()

    const [open, setOpen] = useState(false)
    const [selectedMethod, setSelectedMethod] = useState<AccountPage.AccountMethod | undefined>(undefined)

    const handleEdit = (method: AccountPage.AccountMethod) => {
        if (open && selectedMethod?.id === method.id) {
            handleClose()
            return
        }
        setSelectedMethod(method)
        setMethod(method)
        setOpen(true)
    }

    const handleAdd = () => {
        if (open && !selectedMethod) {
            handleClose()
            return
        }
        setSelectedMethod(undefined)
        setMethod(null)
        setOpen(true)
    }

    const handleClose = () => {
        setOpen(false)
        setSelectedMethod(undefined)
        reset()
    }

    return (
        <Card className="border-0 shadow-sm h-100">
            <Card.Body className="p-4">
                <Card.Title className="fw-bold mb-4" style={{ fontSize: "1.1rem" }}>
                    Payment Methods
                </Card.Title>

                {data?.methods?.length === 0 ? (
                    <p className="text-muted small">No payment methods saved yet.</p>
                ) : (
                    <div className="d-flex flex-column gap-2 mb-3">
                        {data?.methods?.map((method) => (
                            <div
                                key={method.id}
                                className="d-flex align-items-center justify-content-between flex-wrap gap-2"
                            >
                                <span className="small text-dark">
                                    {method.card_brand} ending in {method.card_last_four}
                                </span>
                                <div className="d-flex gap-1 align-items-center flex-wrap">
                                    {method.is_default && (
                                        <Badge
                                            bg="secondary"
                                            className="fw-normal"
                                            style={{ fontSize: "0.72rem" }}
                                        >
                                            Default
                                        </Badge>
                                    )}
                                    <Button
                                        size="sm"
                                        variant={
                                            open && selectedMethod?.id === method.id
                                                ? "secondary"
                                                : "outline-secondary"
                                        }
                                        className="border-0 shadow-sm py-0 px-2"
                                        style={{ fontSize: "0.75rem" }}
                                        onClick={() => handleEdit(method)}
                                    >
                                        {open && selectedMethod?.id === method.id ? "Close" : "Edit"}
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="outline-danger"
                                        className="border-0 shadow-sm py-0 px-2"
                                        style={{ fontSize: "0.75rem" }}
                                        onClick={() => handleDeleteCard(method.id)}
                                    >
                                        Delete
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <Collapse in={open}>
                    <div>
                        <hr className="my-3" />
                        <p className="fw-semibold small text-muted mb-3">
                            {selectedMethod ? "Edit card" : "Add new card"}
                        </p>
                        <PaymentMethodForm
                            method={selectedMethod}
                            onSuccess={handleClose}
                            onCancel={handleClose}
                        />
                    </div>
                </Collapse>

                {!open && <Button
                    variant={open && !selectedMethod ? "secondary" : "primary"}
                    className="w-100 fw-semibold mt-3"
                    style={{
                        backgroundColor: open && !selectedMethod ? undefined : "#2d8de0",
                        border: "none",
                    }}
                    onClick={handleAdd}
                >
                    {"Add new card"}
                </Button>}
            </Card.Body>
        </Card>
    )
}

export default PaymentMethodsCard
