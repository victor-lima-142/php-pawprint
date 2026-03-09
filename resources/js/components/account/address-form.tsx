import type {SubmitEvent} from 'react';
import {Button, Card, Col, Form, Row} from 'react-bootstrap';
import {useCustomerAddressStore} from '@/stores/customer-address-store';
import api from "@/lib/axios.ts";
import {useAccountStore} from "@/stores/account-store.ts";

export const AddressForm = () => {
    const {selectedAddress, closeForm, isOpen} = useCustomerAddressStore();
    const {updateAddressesList} = useAccountStore();

    const isUpdate = !!selectedAddress?.id;

    if (!isOpen) return null;

    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());
        if (!isUpdate) {
            const response = await api.post(`/me/addresses`, data);
            if (response?.data?.addresses && (response.status === 201 || response.status === 200)) {
                updateAddressesList(response.data.addresses);
                closeForm();
            }
        } else {
            const response = await api.put(`/me/addresses/${selectedAddress?.id}`, data);
            if (response?.data?.addresses && (response.status === 200 || response.status === 201)) {
                updateAddressesList(response.data.addresses);
                closeForm();
            }
        }
    };

    return (
        <Card className="mb-4 shadow-sm border-0 bg-light">
            <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h5 className="mb-0 fw-bold">
                        {isUpdate ? 'Edit Address' : 'New Address'}
                    </h5>
                    <Button variant="close" onClick={closeForm} aria-label="Close"/>
                </div>

                <Form onSubmit={handleSubmit}>
                    <Row className="g-3">
                        {/* Row 1: Street Address */}
                        <Col md={12}>
                            <Form.Group controlId="formAddress">
                                <Form.Label className="small fw-semibold">Address</Form.Label>
                                <Form.Control
                                    name="address"
                                    type="text"
                                    placeholder="Ex: 123 Flower Street"
                                    defaultValue={selectedAddress?.address || ''}
                                    required
                                />
                            </Form.Group>
                        </Col>

                        <Col md={8}>
                            <Form.Group controlId="formNeighborhood">
                                <Form.Label className="small fw-semibold">Neighborhood</Form.Label>
                                <Form.Control
                                    name="neighborhood"
                                    type="text"
                                    defaultValue={selectedAddress?.neighborhood || ''}
                                />
                            </Form.Group>
                        </Col>
                        <Col md={4}>
                            <Form.Group controlId="formZipCode">
                                <Form.Label className="small fw-semibold">ZIP Code</Form.Label>
                                <Form.Control
                                    name="zip_code"
                                    type="text"
                                    defaultValue={selectedAddress?.zip_code || ''}
                                />
                            </Form.Group>
                        </Col>

                        <Col md={4}>
                            <Form.Group controlId="formCity">
                                <Form.Label className="small fw-semibold">City</Form.Label>
                                <Form.Control
                                    name="city"
                                    type="text"
                                    defaultValue={selectedAddress?.city || ''}
                                />
                            </Form.Group>
                        </Col>
                        <Col md={4}>
                            <Form.Group controlId="formCountry">
                                <Form.Label className="small fw-semibold">Country</Form.Label>
                                <Form.Control
                                    name="country"
                                    type="text"
                                    placeholder="Country"
                                    defaultValue={selectedAddress?.country || ''}
                                />
                            </Form.Group>
                        </Col>
                        <Col md={4}>
                            <Form.Group controlId="formState">
                                <Form.Label className="small fw-semibold">State</Form.Label>
                                <Form.Control
                                    name="state"
                                    type="text"
                                    maxLength={2}
                                    placeholder="State Code"
                                    defaultValue={selectedAddress?.state || ''}
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <div className="mt-4 d-flex gap-2 justify-content-end">
                        <Button variant="secondary" onClick={closeForm} size={"sm"} className="px-4">
                            {"Cancel"}
                        </Button>
                        <Button variant={"primary"} type="submit" size={"sm"}>
                            {isUpdate ? 'Save Changes' : 'Register Address'}
                        </Button>
                    </div>
                </Form>
            </Card.Body>
        </Card>
    );
};
