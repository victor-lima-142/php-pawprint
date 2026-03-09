import Carousel from "react-bootstrap/Carousel";

export default function HomeCarousel() {
    return (
        <Carousel interval={3000}>
            <Carousel.Item>
                <img
                    className="carousel-image"
                    src="/images/carousel/carr-1.png"
                    alt="Slide 1"
                />
            </Carousel.Item>

            <Carousel.Item>
                <img
                    className="carousel-image"
                    src="/images/carousel/carr-2.png"
                    alt="Slide 2"
                />
            </Carousel.Item>

            <Carousel.Item>
                <img
                    className="carousel-image"
                    src="/images/carousel/carr-3.png"
                    alt="Slide 3"
                />
            </Carousel.Item>

            <Carousel.Item>
                <img
                    className="carousel-image"
                    src="/images/carousel/carr-4.png"
                    alt="Slide 4"
                />
            </Carousel.Item>
        </Carousel>
    );
}
