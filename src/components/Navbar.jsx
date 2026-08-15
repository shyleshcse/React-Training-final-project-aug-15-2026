import { NavLink, Link } from "react-router-dom";
import { useOrder } from "../context/OrderContext";

function Navbar() {

    const { items } = useOrder();

    const orderCount = items.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <nav className="navbar">

            <div className="navbar-container">

                <Link
                    to="/"
                    className="restaurant-logo"
                >
                    <span className="logo-icon">
                        R
                    </span>

                    <span>
                        Royal <strong>Table</strong>
                    </span>
                </Link>


                <div className="navbar-links">

                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive
                                ? "nav-link active"
                                : "nav-link"
                        }
                    >
                        Home
                    </NavLink>


                    <NavLink
                        to="/menu"
                        className={({ isActive }) =>
                            isActive
                                ? "nav-link active"
                                : "nav-link"
                        }
                    >
                        Menu
                    </NavLink>


                    <NavLink
                        to="/reservations"
                        className={({ isActive }) =>
                            isActive
                                ? "nav-link active"
                                : "nav-link"
                        }
                    >
                        Reservations
                    </NavLink>


                    <NavLink
                        to="/orders"
                        className={({ isActive }) =>
                            isActive
                                ? "nav-link active"
                                : "nav-link"
                        }
                    >
                        Orders
                    </NavLink>


                    <NavLink
                        to="/about"
                        className={({ isActive }) =>
                            isActive
                                ? "nav-link active"
                                : "nav-link"
                        }
                    >
                        About
                    </NavLink>


                    <NavLink
                        to="/contact"
                        className={({ isActive }) =>
                            isActive
                                ? "nav-link active"
                                : "nav-link"
                        }
                    >
                        Contact
                    </NavLink>

                </div>


                <div className="navbar-actions">

                    <Link
                        to="/orders"
                        className="order-button"
                    >
                        Order
                        <span>{orderCount}</span>
                    </Link>


                    <Link
                        to="/reservations"
                        className="navbar-book-button"
                    >
                        Book a Table
                    </Link>

                </div>

            </div>

        </nav>
    );
}

export default Navbar;