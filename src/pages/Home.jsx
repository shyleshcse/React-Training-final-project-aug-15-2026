import { Link } from "react-router-dom";
import heroImage from "../assets/respic.jpg";

function Home() {

    return (
        <main>

            <section className="hero-section">

                <div className="hero-content">

                    <span className="hero-label">
                        WELCOME TO ROYAL TABLE
                    </span>

                    <h1>
                        Good Food.
                        <span>Great Moments.</span>
                    </h1>

                    <p>
                        Experience delicious food, warm hospitality,
                        and memorable dining moments at Royal Table.
                    </p>


                    <div className="hero-buttons">

                        <Link
                            to="/menu"
                            className="primary-button"
                        >
                            Explore Our Menu
                        </Link>


                        <Link
                            to="/reservations"
                            className="secondary-button"
                        >
                            Book a Table
                        </Link>

                    </div>

                </div>


                <div className="hero-card">

                    <img
                        src={heroImage}
                        alt="Royal Table Restaurant"
                    />

                    <div className="hero-card-content">

                        <span>OPEN TODAY</span>

                        <h3>
                            Freshly Prepared
                        </h3>

                        <p>
                            Quality ingredients.
                            Authentic flavours.
                        </p>

                    </div>

                </div>

            </section>


            <section className="home-features">

                <div className="section-heading">

                    <span>WHY CHOOSE US</span>

                    <h2>
                        A Dining Experience
                        <br />
                        Worth Remembering
                    </h2>

                </div>


                <div className="feature-grid">

                    <div className="feature-card">

                        <div className="feature-icon">
                            01
                        </div>

                        <h3>
                            Fresh Ingredients
                        </h3>

                        <p>
                            We carefully select quality ingredients
                            for every dish we prepare.
                        </p>

                    </div>


                    <div className="feature-card">

                        <div className="feature-icon">
                            02
                        </div>

                        <h3>
                            Expert Chefs
                        </h3>

                        <p>
                            Our chefs combine traditional flavours
                            with modern cooking techniques.
                        </p>

                    </div>


                    <div className="feature-card">

                        <div className="feature-icon">
                            03
                        </div>

                        <h3>
                            Warm Hospitality
                        </h3>

                        <p>
                            Friendly service designed to make
                            every visit comfortable.
                        </p>

                    </div>

                </div>

            </section>

        </main>
    );
}

export default Home;