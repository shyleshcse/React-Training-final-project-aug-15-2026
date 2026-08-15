import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-container">

                <div className="footer-brand">

                    <h2>
                        Royal <span>Table</span>
                    </h2>

                    <p>
                        Great food, warm hospitality,
                        and memorable moments.
                    </p>

                </div>


                <div className="footer-section">

                    <h3>Quick Links</h3>

                    <Link to="/">
                        Home
                    </Link>

                    <Link to="/menu">
                        Menu
                    </Link>

                    <Link to="/reservations">
                        Reservations
                    </Link>

                    <Link to="/orders">
                        Orders
                    </Link>

                </div>


                <div className="footer-section">

                    <h3>Opening Hours</h3>

                    <p>
                        Monday - Friday: 11 AM - 10 PM
                    </p>

                    <p>
                        Saturday - Sunday: 10 AM - 11 PM
                    </p>

                </div>


                <div className="footer-section">

                    <h3>Contact</h3>

                    <p>
                        +91 98765 43210
                    </p>

                    <p>
                        royaltable@gmail.com
                    </p>

                    <p>
                        Tamil Nadu, India
                    </p>

                </div>

            </div>


            <div className="footer-bottom">

                © 2026 Royal Table. All rights reserved.

            </div>

        </footer>
    );
}

export default Footer;