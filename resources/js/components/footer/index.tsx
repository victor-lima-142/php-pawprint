import React, {useState} from "react";
import {Link} from "@inertiajs/react";

export function Footer() {
    const [newsletterEmail, setNewsletterEmail] = useState("");

    const handleNewsletterSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // handle newsletter signup
        setNewsletterEmail("");
    };

    return (
        <footer className="border-top py-4 bg-dark text-light">
            <div className="container">
                <div className="row">
                    {/* Quick Links */}
                    <div className="col-6 col-md-3 mb-3">
                        <h6 className="fw-bold mb-3">Quick Links</h6>
                        <ul className="list-unstyled">
                            <li><Link href="/" className="text-light text-decoration-none small d-block mb-1">Quick
                                Links</Link></li>
                            <li><Link href="/shop"
                                      className="text-light text-decoration-none small d-block mb-1">Shop</Link>
                            </li>
                            <li><Link href="/categories"
                                      className="text-light text-decoration-none small d-block mb-1">Categories</Link>
                            </li>
                            <li><Link href="/about"
                                      className="text-light text-decoration-none small d-block mb-1">About</Link></li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div className="col-6 col-md-3 mb-3">
                        <h6 className="fw-bold mb-3">Customer Service</h6>
                        <ul className="list-unstyled">
                            <li><Link href="/faq" className="text-light text-decoration-none small d-block mb-1">Customer
                                Service</Link></li>
                            <li><Link href="/shipping" className="text-light text-decoration-none small d-block mb-1">Shipping
                                Info</Link></li>
                            <li><Link href="/returns"
                                      className="text-light text-decoration-none small d-block mb-1">Returns</Link></li>
                            <li><Link href="/contact" className="text-light text-decoration-none small d-block mb-1">Contact
                                Us</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="col-12 col-md-4 mb-3">
                        <h6 className="fw-bold mb-3">Newsletter Signup</h6>
                        <form onSubmit={handleNewsletterSubmit}>
                            <div className="input-group input-group-sm">
                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="Email address"
                                    style={{borderBottomLeftRadius: 16, borderTopLeftRadius: 16}}
                                    value={newsletterEmail}
                                    onChange={(e) => setNewsletterEmail(e.target.value)}
                                    required
                                />
                                <button
                                    className="btn btn-primary"
                                    type="submit"
                                    style={{
                                        backgroundColor: "#1a6fbf",
                                        borderColor: "#1a6fbf",
                                        borderBottomRightRadius: 16,
                                        borderTopRightRadius: 16
                                    }}
                                >
                                    Subscribe
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Social */}
                    <div className="col-12 col-md-2 mb-3 d-flex align-items-start justify-content-md-end gap-2 pt-md-4">
                        <Link href="https://facebook.com" className="text-light" target="_blank" rel="noreferrer">
                            <i className="bi bi-facebook" style={{fontSize: 22}}/>
                        </Link>
                        <Link href="https://instagram.com" className="text-light" target="_blank" rel="noreferrer">
                            <i className="bi bi-instagram" style={{fontSize: 22}}/>
                        </Link>
                        <Link href="https://twitter.com" className="text-light" target="_blank" rel="noreferrer">
                            <i className="bi bi-twitter" style={{fontSize: 22}}/>
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
