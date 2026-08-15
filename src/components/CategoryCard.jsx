import { Link } from "react-router-dom";

function CategoryCard({
    category,
    description
}) {

    return (
        <Link
            to={`/menu/category/${category}`}
            className="category-card"
        >

            <span className="category-number">
                {category.charAt(0)}
            </span>

            <div>

                <span className="category-label">
                    EXPLORE
                </span>

                <h3>
                    {category}
                </h3>

                <p>
                    {description}
                </p>

            </div>

            <span className="category-arrow">
                →
            </span>

        </Link>
    );
}

export default CategoryCard;