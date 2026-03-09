import React from "react"
import {Badge, Button, Card} from "react-bootstrap"
import {useAccountStore} from "@/stores/account-store"
import {useCustomerAddressStore} from "@/stores/customer-address-store.ts";
import {AddressForm} from "@/components/account/address-form.tsx";

const AddressesCard: React.FC = () => {
    const {getAddresses, handleDeleteAddress, handleSetDefaultAddress} = useAccountStore()
    const addresses = getAddresses()
    const {openForm, isOpen} = useCustomerAddressStore();

    return (
        <Card className="border-0 shadow-sm h-100">
            <Card.Body className="p-4">
                <Card.Title className="fw-bold mb-4" style={{fontSize: "1.1rem"}}>
                    Addresses
                </Card.Title>

                {addresses.length === 0 ? (
                    <p className="text-muted small">No addresses saved yet.</p>
                ) : (
                    <div className="d-flex flex-column gap-2 mb-3">
                        {addresses.map((addr, index) => (
                            <div
                                key={addr.id}
                                className="d-flex align-items-center justify-content-between flex-wrap gap-2"
                            >
                                <span className="small text-dark">
                                    {addr.address}, {addr.city}, {addr.state},{" "}
                                    {addr.country}
                                </span>
                                <div className="d-flex gap-1 align-items-center flex-wrap">
                                    {Boolean(addr.default) && (
                                        <Badge
                                            bg="secondary"
                                            className="fw-normal"
                                            style={{fontSize: "0.72rem"}}
                                        >
                                            Default
                                        </Badge>
                                    )}
                                    <Button
                                        size="sm"
                                        variant="outline-secondary"
                                        className="border-0 shadow-sm py-0 px-2"
                                        style={{fontSize: "0.75rem"}}
                                        onClick={() => openForm(addr)}
                                    >
                                        Edit
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="outline-danger"
                                        className="border-0 shadow-sm py-0 px-2"
                                        style={{fontSize: "0.75rem"}}
                                        onClick={() => handleDeleteAddress(addr.id)}
                                    >
                                        Delete
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <AddressForm/>

                {!isOpen && <Button
                    variant="primary"
                    className="w-100 fw-semibold mt-2"
                    style={{backgroundColor: "#2d8de0", border: "none"}}
                    onClick={() => openForm()}
                >
                    {'Add New Address'}
                </Button>}
            </Card.Body>
        </Card>
    )
}

export default AddressesCard
