import React from "react"
import {Card} from "react-bootstrap"
import {useAccountStore} from "@/stores/account-store"
import {BsCheckCircleFill, BsEnvelopeFill, BsFillTelephoneFill} from "react-icons/bs";

const VerificationCard: React.FC = () => {
    const user = useAccountStore((s) => s.getUser())
    if (!user) return null

    const isEmailVerified = !!user.email_verified_at
    const isPhoneVerified = user.customer?.is_phone_verified === 1

    return (
        <Card className="border-0 shadow-sm">
            <Card.Body className="p-4">
                {/* Email */}
                <div className="d-flex align-items-center justify-content-between py-2">
                    <div className="d-flex align-items-center gap-2">
                        <BsEnvelopeFill size={16} style={{color: "#2d8de0"}}/>
                        <span className="small fw-medium">Email Verified</span>
                    </div>
                    <BsCheckCircleFill
                        size={18}
                        style={{color: isEmailVerified ? "#28a745" : "#ccc"}}
                    />
                </div>

                <hr className="my-1" style={{opacity: 0.15}}/>

                {/* Phone */}
                <div className="d-flex align-items-center justify-content-between py-2">
                    <div className="d-flex align-items-center gap-2">
                        <BsFillTelephoneFill size={16} style={{color: "#2d8de0"}}/>
                        <span className="small fw-medium">Phone Verified</span>
                    </div>
                    <BsCheckCircleFill
                        size={18}
                        style={{color: isPhoneVerified ? "#28a745" : "#ccc"}}
                    />
                </div>
            </Card.Body>
        </Card>
    )
}

export default VerificationCard
