import {Button, Col, Container, Nav, Row, Tab,} from "react-bootstrap";
import RatingStars from "@/components/product/rating-stars.tsx";
import {useState} from "react";
import {useCartActions} from "@/hooks/use-cart.ts";
import {useIsAuthenticated} from "@/hooks/use-auth.ts";
import {router} from "@inertiajs/react";
import {ProductPage} from "@/types/product-page";
import ListSimpleProducts from "@/components/home/list-simple-products.tsx";
import {useCurrency} from "@/hooks/use-currency.ts";

function QuantitySelector({increment, decrement, qty}: { increment: () => void; decrement: () => void; qty: number }) {

    return (
        <div
            className="d-inline-flex align-items-center border rounded-pill overflow-hidden"
            style={{width: 120, height: 40, userSelect: "none"}}
        >
            <button
                type="button"
                className="btn btn-light border-0 flex-fill d-flex align-items-center justify-content-center fw-bold"
                style={{height: "100%", fontSize: "1.2rem"}}
                onClick={decrement}
            >
                −
            </button>
            <span
                className="flex-fill text-center fw-semibold"
                style={{
                    fontSize: "1rem",
                    borderLeft: "1px solid #dee2e6",
                    borderRight: "1px solid #dee2e6",
                    lineHeight: "40px"
                }}
            >
        {qty}
      </span>
            <button
                type="button"
                className="btn btn-light border-0 flex-fill d-flex align-items-center justify-content-center fw-bold"
                style={{height: "100%", fontSize: "1.2rem"}}
                onClick={increment}
            >
                +
            </button>
        </div>
    );
}

export default function ProductDetail({product, related}: ProductPage.PageProps) {

    const [qty, setQty] = useState(1);
    const {addItem: _addToCart} = useCartActions();
    const isAuthenticated = useIsAuthenticated();
    const [coverImage, setCoverImage] = useState(product.cover_image_1);
    const formatter = useCurrency();

    const increment = () => setQty(qty + 1);
    const decrement = () => qty > 1 && setQty(qty - 1);

    const addToCart = async () => {
        if (!isAuthenticated) {
            router.replace({
                url: "/auth"
            });
            return;
        }
        await _addToCart(product, qty);
    }

    return (
        <Container className="py-4">
            <Row className="g-4 mb-5">
                {/* Product Image */}
                <Col md={5}>
                    <div
                        className="d-flex align-items-center justify-content-center rounded-4 p-2"
                        style={{
                            background: "#dce9f5",
                            minHeight: 340,
                            border: "1px solid #c8ddf0",
                        }}
                    >
                        <img
                            src={coverImage}
                            alt={product.name}
                            className={"rounded-4"}
                            style={{width: "100%", height: "auto", objectFit: "contain"}}
                        />
                    </div>
                </Col>

                {/* Product Info */}
                <Col md={7} className="d-flex flex-column justify-content-center">
                    <h1
                        className="fw-bold mb-2"
                        style={{fontSize: "2rem", color: "#1a73e8"}}
                    >
                        {product.name}
                    </h1>

                    <h2 className="fw-bold mb-2" style={{fontSize: "1.75rem", color: "#222"}}>
                        {formatter(product.price)}
                    </h2>

                    <div className="d-flex align-items-center gap-2 mb-3">
                        <RatingStars rating={product.rating}/>
                    </div>

                    <p className="text-muted mb-4" style={{fontSize: "0.95rem", lineHeight: 1.65}}>
                        {product.description}
                    </p>

                    {/* Quantity + Add to Cart */}
                    <div className="d-flex align-items-center gap-3 flex-wrap">
                        <div>
                            <div
                                className="text-secondary mb-1"
                                style={{fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.04em"}}
                            >
                                {"Quantity"}
                            </div>
                            <QuantitySelector qty={qty} increment={increment} decrement={decrement}/>
                        </div>

                        <Button
                            variant="primary"
                            size="lg"
                            className="d-flex align-items-center gap-2 px-4"
                            style={{
                                borderRadius: 10,
                                background: "#1a73e8",
                                borderColor: "#1a73e8",
                                height: 48,
                                marginTop: 24,
                            }}
                            onClick={addToCart}
                        >
                            <div className="d-flex justify-content-center align-items-center">
                                <i className="bi bi-cart-plus me-3"/>
                                {"Add to cart"}
                            </div>
                        </Button>
                    </div>
                </Col>
            </Row>
            <Row className="mb-5">
                {[product.cover_image_1, product.cover_image_2, product.cover_image_3, product.cover_image_4, product.cover_image_5].filter(Boolean).map((img) => (
                    <Col key={img} md={2} onClick={() => setCoverImage(img)} style={{cursor: "pointer"}}>
                        <img
                            src={img}
                            alt={product.name}
                            className={"rounded-4"}
                            style={{
                                width: "100%",
                                height: "auto",
                                objectFit: "contain",
                                border: `${img === coverImage ? "2px solid var(--bs-body-color)" : "none"}`
                            }}
                        />
                    </Col>
                ))}
            </Row>

            {/* ── Tabs ─────────────────────────────── */}
            <Tab.Container defaultActiveKey="description">
                <Nav
                    variant="underline"
                    className="mb-4"
                    style={{borderBottom: "2px solid #e9ecef"}}
                >
                    <Nav.Item>
                        <Nav.Link
                            eventKey="description"
                            className="fw-semibold px-0 me-4 text-secondary"
                            style={{color: "#1a73e8"}}
                        >
                            {"Description"}
                        </Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link
                            eventKey="specifications"
                            className="fw-semibold px-0 me-4 text-secondary"
                        >
                            {"Specifications"}
                        </Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link
                            eventKey="reviews"
                            className="fw-semibold px-0 text-secondary"
                        >
                            {"Reviews"}
                        </Nav.Link>
                    </Nav.Item>
                </Nav>

                <Tab.Content>
                    <Tab.Pane eventKey="description">
                        <p className="text-muted" style={{lineHeight: 1.8}}>{product.description}</p>
                    </Tab.Pane>
                    <Tab.Pane eventKey="specifications">
                        <p className="text-muted">Specifications content goes here.</p>
                    </Tab.Pane>
                    <Tab.Pane eventKey="reviews">
                        <p className="text-muted">Reviews content goes here.</p>
                    </Tab.Pane>
                </Tab.Content>
            </Tab.Container>

            <hr/>

            <section className="py-2 container mx-auto mt-5">
                <h1 className={"text-primary fs-3 text-center fw-bold"}>{"Related Products"}</h1>
                <hr className="w-25 mx-auto border-2 border-primary opacity-100"/>
            </section>

            <ListSimpleProducts products={related.data}/>
        </Container>
    );
}
