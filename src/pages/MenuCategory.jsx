import {
    Link,
    useParams
} from "react-router-dom";

import MenuCard from "../components/MenuCard";
import useMenu from "../hooks/useMenu";

function MenuCategory() {

    const { categoryName } = useParams();

    const apiUrl =
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`;

    const {
        menu,
        loading,
        error
    } = useMenu(apiUrl);


    return (
        <div>

            <div className="category-heading">

                <span className="page-label">
                    MENU CATEGORY
                </span>

                <h2>
                    {categoryName}
                </h2>

                <p>
                    Explore our {categoryName.toLowerCase()}
                    dishes.
                </p>

            </div>


            {loading && (

                <div className="status-card">

                    <div className="loader"></div>

                    <h2>
                        Loading {categoryName} dishes...
                    </h2>

                </div>

            )}


            {error && (

                <div className="status-card error-card">

                    <h2>
                        Unable to fetch menu data.
                    </h2>

                </div>

            )}


            {!loading &&
                !error &&
                menu.length > 0 && (

                    <div className="menu-grid">

                        {menu.slice(0, 6).map((item) => (

                            <MenuCard
                                key={item.idMeal}
                                item={item}
                            />

                        ))}

                    </div>

                )}


            {!loading &&
                !error &&
                menu.length === 0 && (

                    <div className="status-card">

                        <h2>
                            No dishes available.
                        </h2>

                    </div>

                )}


            <div className="back-menu">

                <Link to="/menu">
                    ← Back to All Dishes
                </Link>

            </div>

        </div>
    );
}

export default MenuCategory;