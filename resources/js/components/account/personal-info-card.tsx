import React from "react"
import {Badge, Button, Card, Form} from "react-bootstrap"
import {useAccountStore} from "@/stores/account-store"
import {BsCheckCircleFill, BsPencilFill} from "react-icons/bs";

const PersonalInfoCard: React.FC = () => {
    const {
        getUser,
        isEditingPersonalInfo,
        setIsEditingPersonalInfo,
        editName,
        editEmail,
        editPhone,
        setEditName,
        setEditEmail,
        setEditPhone,
    } = useAccountStore()

    const user = getUser()
    if (!user) return null

    const isEmailVerified = !!user.email_verified_at
    const isPhoneVerified = user.customer?.is_phone_verified === 1

    const handleSave = () => {
        // In real app: call API to save changes
        setIsEditingPersonalInfo(false)
    }

    return (
        <Card className="border-0 shadow-sm h-100">
            <Card.Body className="p-4">
                <Card.Title className="fw-bold mb-4" style={{fontSize: "1.1rem"}}>
                    Personal Information
                </Card.Title>

                {!isEditingPersonalInfo ? (
                    <>
                        {/* Name */}
                        <div className="mb-3">
                            <div className="text-muted small mb-1">Name</div>
                            <div className="d-flex align-items-center justify-content-between">
                                <span className="fw-medium">{user.name}</span>
                                <Button
                                    variant="link"
                                    className="p-0 text-primary"
                                    onClick={() => setIsEditingPersonalInfo(true)}
                                    title="Edit"
                                >
                                    <BsPencilFill size={14}/>
                                </Button>
                            </div>
                        </div>

                        {/* Email */}
                        <div className="mb-3">
                            <div className="text-muted small mb-1">Email</div>
                            <div className="d-flex align-items-center gap-2">
                                <span className="fw-medium">{user.email}</span>
                                {isEmailVerified && (
                                    <Badge
                                        bg="success"
                                        className="d-flex align-items-center gap-1 px-2 py-1"
                                        style={{fontSize: "0.75rem"}}
                                    >
                                        <BsCheckCircleFill size={10}/>
                                        Verified
                                    </Badge>
                                )}
                            </div>
                        </div>

                        {/* Phone */}
                        <div className="mb-4">
                            <div className="text-muted small mb-1">Phone</div>
                            <div className="d-flex align-items-center gap-2">
                                <span className="fw-medium">
                                    {user.customer?.phone ?? "—"}
                                </span>
                                {isPhoneVerified && (
                                    <Badge
                                        bg="success"
                                        className="d-flex align-items-center gap-1 px-2 py-1"
                                        style={{fontSize: "0.75rem"}}
                                    >
                                        <BsCheckCircleFill size={10}/>
                                        Verified
                                    </Badge>
                                )}
                            </div>
                        </div>

                        <Button
                            variant="primary"
                            className="w-100 fw-semibold"
                            style={{backgroundColor: "#2d8de0", border: "none"}}
                            onClick={() => setIsEditingPersonalInfo(true)}
                        >
                            Edit
                        </Button>
                    </>
                ) : (
                    <>
                        <Form.Group className="mb-3">
                            <Form.Label className="text-muted small">Name</Form.Label>
                            <Form.Control
                                type="text"
                                value={editName}
                                onChange={(e) => setEditName(e.target.value)}
                                className="border-0 shadow-sm"
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label className="text-muted small">Email</Form.Label>
                            <Form.Control
                                type="email"
                                value={editEmail}
                                onChange={(e) => setEditEmail(e.target.value)}
                                className="border-0 shadow-sm"
                            />
                        </Form.Group>

                        <Form.Group className="mb-4">
                            <Form.Label className="text-muted small">Phone</Form.Label>
                            <Form.Control
                                type="tel"
                                value={editPhone}
                                onChange={(e) => setEditPhone(e.target.value)}
                                className="border-0 shadow-sm"
                            />
                        </Form.Group>

                        <div className="d-flex gap-2">
                            <Button
                                variant="primary"
                                className="w-100 fw-semibold"
                                style={{backgroundColor: "#2d8de0", border: "none"}}
                                onClick={handleSave}
                            >
                                Save
                            </Button>
                            <Button
                                variant="outline-secondary"
                                className="w-100 fw-semibold border-0 shadow-sm"
                                onClick={() => setIsEditingPersonalInfo(false)}
                            >
                                Cancel
                            </Button>
                        </div>
                    </>
                )}
            </Card.Body>
        </Card>
    )
}

export default PersonalInfoCard
