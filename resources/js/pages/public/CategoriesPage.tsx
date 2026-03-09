import type {Categories} from "@/types/categories-page";
import {Card, Col, Container, Row} from "react-bootstrap";
import OfferBanner from "@/components/home/offer-banner.tsx";
import {router} from "@inertiajs/react";

export default function CategoriesPage(props: Categories.PageProps) {

    const navigateCategory = (id: string) => {
        router.get(`/category/${id}`);
    }

    return (<Container>
        <section className="p-4 container mx-auto">
            <h1 className={"text-primary fs-3 text-center fw-bold"}>{"Shop By Category"}</h1>
            <hr className="w-25 mx-auto border-2 border-primary opacity-100"/>
        </section>
        <Row className="g-4 mb-5 align-items-stretch">
            {props.data.map(({products, id, name, description}, index) => {
                const firstProduct = products[0];
                return (
                    <Col md={4} lg={4} sm={6} xs={6} key={index + "-" + id} className="d-flex">
                        <article className="p-1 w-100">
                            <Card onClick={() => navigateCategory(id)} className="border-0 p-3 shadow-sm h-100"
                                  style={{cursor: "pointer"}}>
                                <Row className="h-100 align-items-stretch">
                                    {firstProduct && (
                                        <Col md={5} sm={5} xs={12} className="d-flex">
                                            <Card.Img
                                                src={firstProduct?.cover_image_1}
                                                variant="top"
                                                className="rounded-3"
                                                style={{
                                                    width: "100%",
                                                    height: "100%",
                                                    minHeight: "120px",
                                                    objectFit: "cover"
                                                }}
                                            />
                                        </Col>
                                    )}
                                    <Col md={7} sm={7} xs={12}>
                                        <Card.Title style={{fontSize: "1.1rem"}}>{name}</Card.Title>
                                        <Card.Text style={{fontSize: ".85rem"}}>{description}</Card.Text>
                                    </Col>
                                </Row>
                            </Card>
                        </article>
                    </Col>
                );
            })}
        </Row>
        <hr className="w-50 mx-auto border-2 border-primary opacity-100"/>
        <div>
            <OfferBanner/>
        </div>
    </Container>);
}
