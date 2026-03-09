import React, {useEffect} from "react"
import {Col, Container, Row} from "react-bootstrap"
import {
    AccountSidebar,
    AddressesCard,
    ChangePasswordCard,
    PaymentMethodsCard,
    PersonalInfoCard,
    VerificationCard
} from "@/components/account";
import {useAccountStore} from "@/stores/account-store.ts"
import type {AccountPage} from "@/types/account-page"
import "../../../css/account-page.css"

const PlaceholderSection: React.FC<{ title: string }> = ({title}) => (
    <div>
        <h4 className="fw-bold mb-3">{title}</h4>
        <p className="text-muted">Content coming soon.</p>
    </div>
)

export default function AccountPage(data: AccountPage.PageProps) {
    const {setData, activeSection} = useAccountStore()
    console.log("data", data)
    useEffect(() => setData(data), [data, setData]);

    const renderContent = () => {
        switch (activeSection) {
            case "account-details":
                return (
                    <>
                        <h4 className="fw-bold mb-4">{"Account Details"}</h4>
                        <Row className="g-4">
                            <Col xs={12} lg={6}>
                                <PersonalInfoCard/>
                            </Col>
                            <Col xs={12} lg={6}>
                                <VerificationCard/>
                            </Col>
                        </Row>
                    </>
                )
            case "dashboard":
                return <PlaceholderSection title="Dashboard"/>
            case "orders":
                return <PlaceholderSection title="Orders"/>
            case "addresses":
                return (<>
                    <h4 className="fw-bold mb-4">{"Addresses"}</h4>
                    <Row className="g-4">
                        <Col xs={12} lg={12}>
                            <AddressesCard/>
                        </Col>
                    </Row>
                </>)
            case "payment-methods":
                return (<>
                    <h4 className="fw-bold mb-4">{"Addresses"}</h4>
                    <Row className="g-4">
                        <Col xs={12} lg={12}>
                            <PaymentMethodsCard/>
                        </Col>
                    </Row>
                </>)
            case "security":
                return (<>
                    <h4 className="fw-bold mb-4">{"Addresses"}</h4>
                    <Row className="g-4">
                        <Col xs={12} lg={12}>
                            <ChangePasswordCard/>
                        </Col>
                    </Row>
                </>)
            default:
                return <PlaceholderSection title="Undefineed"/>
        }
    }

    return (
        <Container className="account-page py-4 px-3 px-md-4">
            <Row className="g-4">
                <Col xs={12} md={3} lg={3} xl={2}>
                    <div
                        className="border-0 shadow-sm rounded-3 overflow-hidden bg-white sidebar-wrapper"
                        style={{minHeight: "320px"}}
                    >
                        <AccountSidebar/>
                    </div>
                </Col>

                <Col xs={12} md={9} lg={9} xl={10}>
                    {renderContent()}
                </Col>
            </Row>
        </Container>
    )
}
