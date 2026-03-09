import React, {useState} from "react";
import {useCartCount} from "@/hooks/use-cart.ts";
import {useIsAuthenticated} from "@/hooks/use-auth.ts";
import {Link} from "@inertiajs/react";

export function NavigationBar() {
    const [searchQuery, setSearchQuery] = useState("");
    const cartCount = useCartCount();
    const isAuthenticated = useIsAuthenticated();
    return (
        <nav className="navbar navbar-expand-lg border-bottom shadow" style={{backgroundColor: "#f2f2f3"}}>
            <div className="container">
                {/* Brand */}
                <Link className="navbar-brand d-flex align-items-center gap-2" href="/">
                    <svg width="36" height="36" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="18" cy="18" r="18" fill="#0d6efd50"/>
                        <ellipse cx="12" cy="10" rx="3" ry="4" fill="#0d6efd"/>
                        <ellipse cx="24" cy="10" rx="3" ry="4" fill="#0d6efd"/>
                        <ellipse cx="8" cy="18" rx="3" ry="4" fill="#0d6efd" transform="rotate(-30 8 18)"/>
                        <ellipse cx="28" cy="18" rx="3" ry="4" fill="#0d6efd" transform="rotate(30 28 18)"/>
                        <path
                            d="M18 16 C12 16 10 22 12 26 C14 30 22 30 24 26 C26 22 24 16 18 16Z"
                            fill="#0d6efd"
                        />
                    </svg>
                    <div className="d-flex flex-column">
                        <span className="fw-bold text-primary" style={{fontSize: 18}}>
                          PawPrint
                        </span>
                        <span className="text-muted fw-bolder" style={{fontSize: 12}}>
                          Boutique
                        </span>
                    </div>
                </Link>

                <button
                    className="navbar-toggler border-0"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"/>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    {/* Nav Links */}
                    <ul className="navbar-nav me-auto ms-3">
                        <li className="nav-item">
                            <Link className="nav-link" href="/">Home</Link>
                        </li>
                        <li className="nav-item dropdown">
                            <Link
                                className="nav-link dropdown-toggle"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                            >
                                Shop
                            </Link>
                            <ul className="dropdown-menu">
                                <li><Link className="dropdown-item" href="/category/id-or-name/dogs">Dogs</Link></li>
                                <li><Link className="dropdown-item" href="/category/id-or-name/cats">Cats</Link></li>
                                <li><Link className="dropdown-item"
                                          href="/category/id-or-name/accessories">Accessories</Link></li>
                            </ul>
                        </li>
                        <li className="nav-item dropdown">
                            <Link
                                className="nav-link dropdown-toggle"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                            >
                                Categories
                            </Link>
                            <ul className="dropdown-menu">
                                <li><Link className="dropdown-item" href="/category/id-or-name/food">Food</Link></li>
                                <li><Link className="dropdown-item" href="/category/id-or-name/toys">Toys</Link></li>
                                <li><Link className="dropdown-item" href="/category/id-or-name/grooming">Grooming</Link>
                                </li>
                            </ul>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" href="/about">About</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" href="/contact">Contact</Link>
                        </li>
                    </ul>

                    {/* Search */}
                    <form className="d-flex me-3" style={{maxWidth: 280}}>
                        <div className="input-group input-group-sm"
                             style={{borderTopLeftRadius: 16, borderBottomLeftRadius: 16}}>
                            <input
                                type="search"
                                className="form-control"
                                placeholder="Search"
                                value={searchQuery}
                                style={{borderTopLeftRadius: 16, borderBottomLeftRadius: 16}}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <button className="btn btn-primary" type="submit"
                                    style={{borderTopRightRadius: 16, borderBottomRightRadius: 16}}>
                                <i className="bi bi-search"/>
                            </button>
                        </div>
                    </form>

                    {/* Cart & User */}
                    <div className="d-flex align-items-center gap-3">
                        <Link href="/cart" className="position-relative text-dark">
                            <i className="bi bi-cart2" style={{fontSize: 22}}/>
                            {cartCount > 0 && <span
                                className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary"
                                style={{fontSize: 10}}
                            >
                                {cartCount}
                            </span>}
                        </Link>
                        <Link href={!isAuthenticated ? "/auth" : "/me"} className="text-dark">
                            <i className="bi bi-person-circle" style={{fontSize: 22}}/>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
