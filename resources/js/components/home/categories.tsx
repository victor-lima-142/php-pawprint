import React from "react";
import {getBgColor, getBorderColor, getIcon} from "@/lib/icon-registry";
import {Card, Col, Container, Row} from "react-bootstrap";
import type {HomePage} from "@/types/home-page";
import {Link} from "@inertiajs/react";

export default function ShopByCategory({categories}: { categories: HomePage.Category[] }) {

    function CategoryCard({category}: { category: HomePage.Category }) {
        const IconComponent = getIcon(category.icon);
        const bgCategoryColor = getBgColor(category.order);
        const borderCategoryColor = getBorderColor(category.order);

        return (
            <Col md={4} lg={2} sm={6} xs={6}>
                <Link href={`/category/${category.id}`}>
                    <Card
                        className="p-3"
                        style={{
                            border: `1px solid ${borderCategoryColor}`,
                            backgroundColor: String(bgCategoryColor),
                            borderRadius: 24,
                            cursor: "pointer"
                        }}
                    >
                        <div className="d-flex py-4 mb-2 justify-content-center items-center"
                             style={{backgroundColor: String(borderCategoryColor), borderRadius: "50%"}}>
                            {IconComponent ? <IconComponent size={52}/> : null}
                        </div>
                        <span className="text-sm font-semibold text-gray-600 tracking-wide">
                    {category.label}
                </span>
                    </Card>
                </Link>
            </Col>
        );
    }

    return (
        <div className="flex items-center justify-center p-8 mt-4">
            <div>
                <h1 className="text-center fs-3 font-bold text-primary mb-8 tracking-tight">
                    {"Shop by Category"}
                </h1>
                <hr className="w-25 mx-auto border-2 border-primary opacity-100"/>
            </div>
            <Container className="mx-auto text-center mt-2">
                <Row className="justify-content-center">
                    {categories.map((cat) => <CategoryCard category={cat} key={cat.id}/>)}
                </Row>
            </Container>
        </div>
    );
}
