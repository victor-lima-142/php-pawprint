import { usePaymentMethodStore } from "@/stores/payment-method-store";
import { AccountPage } from "@/types/account-page";
import { useEffect, useState } from "react";
import { Badge, Button, Col, Form, Row, Spinner } from "react-bootstrap";

const CARD_BRANDS = ["visa", "mastercard", "elo", "amex", "hipercard"];

interface Props {
    method?: AccountPage.AccountMethod;
    onSuccess?: () => void;
    onCancel?: () => void;
}

export default function PaymentMethodForm({ method, onSuccess, onCancel }: Props) {
    const { form, errors, loading, setMethod, setField, reset, submit } =
        usePaymentMethodStore();

    const isEditing = !!method;

    const [expiryDisplay, setExpiryDisplay] = useState("")

    useEffect(() => {
        setMethod(method ?? null);

        if (method?.card_exp_month && method?.card_exp_year) {
            setExpiryDisplay(
                `${String(method.card_exp_month).padStart(2, "0")}/${method.card_exp_year}`
            )
        } else {
            setExpiryDisplay("")
        }

        return () => reset();
    }, [method]);

    const handleExpiryChange = (value: string) => {
        const digits = value.replace(/\D/g, "").slice(0, 6)

        let masked = digits
        if (digits.length > 2) {
            masked = `${digits.slice(0, 2)}/${digits.slice(2)}`
        }

        setExpiryDisplay(masked)

        const month = parseInt(digits.slice(0, 2), 10)
        const year  = parseInt(digits.slice(2), 10)

        if (!isNaN(month)) setField("card_exp_month", String(month))
        if (!isNaN(year) && digits.length > 2) setField("card_exp_year", String(year))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await submit();
            onSuccess?.();
        } catch {}
    };

    return (
        <Form onSubmit={handleSubmit} noValidate>
            {!isEditing && (
                <Form.Group className="mb-4">
                    <Form.Label className="fw-semibold">Card type</Form.Label>
                    <div className="d-flex gap-2">
                        {(["credit_card", "debit_card"] as const).map((type) => (
                            <Button
                                key={type}
                                type="button"
                                variant={form.payment_method === type ? "dark" : "outline-secondary"}
                                size="sm"
                                className="rounded-pill px-3"
                                onClick={() => setField("payment_method", type)}
                            >
                                {type === "credit_card" ? "Credit" : "Debit"}
                            </Button>
                        ))}
                    </div>
                </Form.Group>
            )}

            {isEditing && (
                <div className="d-flex align-items-center gap-2 mb-4 p-3 bg-light rounded">
                    <Badge bg="secondary" className="text-uppercase">
                        {method.payment_method.replace("_", " ")}
                    </Badge>
                    <span className="text-muted small">
                        **** **** **** {method.card_last_four}
                    </span>
                    {method.is_default && (
                        <Badge bg="success" className="ms-auto">Default</Badge>
                    )}
                </div>
            )}

            {!isEditing && (
                <>
                    <Form.Group className="mb-3">
                        <Form.Label>Card brand</Form.Label>
                        <Form.Select
                            value={form.card_brand}
                            onChange={(e) => setField("card_brand", e.target.value)}
                            isInvalid={!!errors.card_brand}
                        >
                            <option value="">Select a brand</option>
                            {CARD_BRANDS.map((b) => (
                                <option key={b} value={b}>
                                    {b.charAt(0).toUpperCase() + b.slice(1)}
                                </option>
                            ))}
                        </Form.Select>
                        <Form.Control.Feedback type="invalid">
                            {errors.card_brand}
                        </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Last four digits</Form.Label>
                        <Form.Control
                            type="text"
                            maxLength={4}
                            placeholder="1234"
                            value={form.card_last_four}
                            onChange={(e) =>
                                setField("card_last_four", e.target.value.replace(/\D/g, ""))
                            }
                            isInvalid={!!errors.card_last_four}
                        />
                        <Form.Control.Feedback type="invalid">
                            {errors.card_last_four}
                        </Form.Control.Feedback>
                    </Form.Group>
                </>
            )}

            <Form.Group className="mb-3">
                <Form.Label>Cardholder name</Form.Label>
                <Form.Control
                    type="text"
                    placeholder="JOHN DOE"
                    value={form.card_holder_name}
                    onChange={(e) =>
                        setField("card_holder_name", e.target.value.toUpperCase())
                    }
                    isInvalid={!!errors.card_holder_name}
                />
                <Form.Control.Feedback type="invalid">
                    {errors.card_holder_name}
                </Form.Control.Feedback>
            </Form.Group>

            <Row className="mb-3">
                <Col xs={isEditing ? 12 : 8}>
                    <Form.Group>
                        <Form.Label>Expiry date</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="MM/YYYY"
                            value={expiryDisplay}
                            onChange={(e) => handleExpiryChange(e.target.value)}
                            isInvalid={!!errors.card_exp_month || !!errors.card_exp_year}
                            maxLength={7}
                        />
                        <Form.Control.Feedback type="invalid">
                            {errors.card_exp_month || errors.card_exp_year}
                        </Form.Control.Feedback>
                    </Form.Group>
                </Col>

                {!isEditing && (
                    <Col xs={4}>
                        <Form.Group>
                            <Form.Label>CVV</Form.Label>
                            <Form.Control
                                type="password"
                                maxLength={4}
                                placeholder="•••"
                                value={form.card_cvv}
                                onChange={(e) =>
                                    setField("card_cvv", e.target.value.replace(/\D/g, ""))
                                }
                                isInvalid={!!errors.card_cvv}
                            />
                            <Form.Control.Feedback type="invalid">
                                {errors.card_cvv}
                            </Form.Control.Feedback>
                        </Form.Group>
                    </Col>
                )}
            </Row>

            <Form.Group className="mb-4">
                <Form.Check
                    type="switch"
                    id="is_default"
                    label="Set as default payment method"
                    checked={form.is_default}
                    onChange={(e) => setField("is_default", e.target.checked)}
                />
            </Form.Group>

            <div className="d-flex gap-2 justify-content-end">
                {onCancel && (
                    <Button
                        type="button"
                        variant="outline-secondary"
                        onClick={onCancel}
                        disabled={loading}
                    >
                        Cancel
                    </Button>
                )}
                <Button type="submit" variant="dark" disabled={loading} className="px-4">
                    {loading ? (
                        <>
                            <Spinner size="sm" className="me-2" />
                            {isEditing ? "Saving..." : "Adding..."}
                        </>
                    ) : isEditing ? "Save changes" : "Add card"}
                </Button>
            </div>
        </Form>
    );
}
