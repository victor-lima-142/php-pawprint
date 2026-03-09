import {Container} from "react-bootstrap";

export default function OfferBanner() {
    return <Container
        className="bg-warning-subtle border-2 shadow-sm border-warning p-5 text-dark-emphasis position-relative my-5 pt-4"
        style={{borderRadius: 16, height: 160}}>
        <h1 className="text-dark-emphasis fs-5 fw-bolder">Special Offer!</h1>
        <h2 className="text-dark-emphasis fs-4">
            {"Get "}<strong>{"10% off"}</strong>{" Your First Order with Code: "}<strong>{"PAW10"}</strong>
        </h2>
        <img src="/images/happy.png" alt="offer banner"
             style={{
                 width: "100%",
                 maxWidth: "202px",
                 position: "absolute",
                 top: "35%",
                 left: "90%",
                 transform: "translate(-50%, -50%)",
                 zIndex: 123456
             }}
        />
    </Container>
}
