import { Link } from "react-router-dom";

function NotFound() {

    return (
        <main className="not-found-page">

            <div className="not-found-number">
                404
            </div>

            <h1>
                Page Not Found
            </h1>

            <p>
                The page you are looking for does not exist.
            </p>

            <Link
                to="/"
                className="primary-button"
            >
                Go to Home
            </Link>

        </main>
    );
}

export default NotFound;