import { NavLink, Outlet } from "react-router-dom";
import CategoryCard from "../components/CategoryCard";


function Menu() {

    const categories = [
        {
            name: "Seafood",
            description: "Fresh seafood dishes and coastal flavours."
        },
        {
            name: "Chicken",
            description: "Delicious chicken dishes prepared by our chefs."
        },
        {
            name: "Dessert",
            description: "Sweet dishes to finish your dining experience."
        },
        {
            name: "Vegetarian",
            description: "Fresh and flavourful vegetarian dishes."
        }
    ];

    return (
        <main className="page">

            <section className="page-header">

                <span className="page-label">
                    OUR MENU
                </span>

                <h1>
                    Discover Our Dishes
                </h1>

                <p>
                    Explore delicious dishes prepared
                    with carefully selected ingredients.
                </p>

            </section>


            <div className="menu-navigation">

                <NavLink
                    to="/menu"
                    end
                    className={({ isActive }) =>
                        isActive
                            ? "menu-nav-link active"
                            : "menu-nav-link"
                    }
                >
                    All Dishes
                </NavLink>


                {categories.map((category) => (

                    <NavLink
                        key={category.name}
                        to={`/menu/category/${category.name}`}
                        className={({ isActive }) =>
                            isActive
                                ? "menu-nav-link active"
                                : "menu-nav-link"
                        }
                    >
                        {category.name}
                    </NavLink>

                ))}

            </div>


            <div className="category-grid">

                {categories.map((category) => (

                    <CategoryCard
                        key={category.name}
                        category={category.name}
                        description={category.description}
                    />

                ))}

            </div>


            <div className="nested-content">

                <Outlet />

            </div>

        </main>
    );
}

export default Menu;