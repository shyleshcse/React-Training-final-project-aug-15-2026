import { useSearchParams } from "react-router-dom";

import MenuCard from "../components/MenuCard";
import useMenu from "../hooks/useMenu";
import getMenuPrice from "../utils/menuPrice";


function MenuAll() {

    const [searchParams, setSearchParams] =
        useSearchParams();


    const searchValue =
        searchParams.get("search") || "";


    const priceFilter =
        searchParams.get("price") || "all";


    const sortValue =
        searchParams.get("sort") || "default";



    const {
        menu,
        loading,
        error
    } = useMenu(
        "https://www.themealdb.com/api/json/v1/1/search.php?s=chicken"
    );



    function updateSearchParams(
        search,
        price,
        sort
    ) {

        const params = {};


        if (search) {
            params.search = search;
        }


        if (price !== "all") {
            params.price = price;
        }


        if (sort !== "default") {
            params.sort = sort;
        }


        setSearchParams(params);

    }



    function handleSearch(event) {

        const value = event.target.value;


        updateSearchParams(
            value,
            priceFilter,
            sortValue
        );

    }



    function handlePriceFilter(event) {

        const value = event.target.value;


        updateSearchParams(
            searchValue,
            value,
            sortValue
        );

    }



    function handleSort(event) {

        const value = event.target.value;


        updateSearchParams(
            searchValue,
            priceFilter,
            value
        );

    }



    const filteredMenu = menu.filter((item) => {


        const matchesSearch =
            item.strMeal
                .toLowerCase()
                .includes(
                    searchValue.toLowerCase()
                );


        const price =
            getMenuPrice(item.idMeal);


        let matchesPrice = true;


        if (priceFilter === "below-200") {

            matchesPrice = price < 200;

        }


        if (priceFilter === "200-300") {

            matchesPrice =
                price >= 200 &&
                price <= 300;

        }


        if (priceFilter === "301-400") {

            matchesPrice =
                price >= 301 &&
                price <= 400;

        }


        if (priceFilter === "above-400") {

            matchesPrice = price > 400;

        }


        return (
            matchesSearch &&
            matchesPrice
        );

    });



    const sortedMenu = [...filteredMenu];


    if (sortValue === "low-high") {

        sortedMenu.sort(
            (a, b) =>
                getMenuPrice(a.idMeal) -
                getMenuPrice(b.idMeal)
        );

    }


    if (sortValue === "high-low") {

        sortedMenu.sort(
            (a, b) =>
                getMenuPrice(b.idMeal) -
                getMenuPrice(a.idMeal)
        );

    }



    return (

        <div>


            {/* Search and Filters */}

            <div className="menu-controls">


                <div className="menu-search">

                    <label htmlFor="menu-search">

                        Search Dishes

                    </label>


                    <input
                        id="menu-search"
                        type="text"
                        value={searchValue}
                        onChange={handleSearch}
                        placeholder="Search dishes..."
                    />

                </div>



                <div className="menu-filter">


                    <label htmlFor="price-filter">

                        Price Range

                    </label>


                    <select
                        id="price-filter"
                        value={priceFilter}
                        onChange={handlePriceFilter}
                    >

                        <option value="all">

                            All Prices

                        </option>


                        <option value="below-200">

                            Below ₹200

                        </option>


                        <option value="200-300">

                            ₹200 - ₹300

                        </option>


                        <option value="301-400">

                            ₹301 - ₹400

                        </option>


                        <option value="above-400">

                            Above ₹400

                        </option>

                    </select>

                </div>



                <div className="menu-filter">


                    <label htmlFor="sort-price">

                        Sort By

                    </label>


                    <select
                        id="sort-price"
                        value={sortValue}
                        onChange={handleSort}
                    >

                        <option value="default">

                            Default

                        </option>


                        <option value="low-high">

                            Price: Low to High

                        </option>


                        <option value="high-low">

                            Price: High to Low

                        </option>

                    </select>

                </div>


            </div>



            {/* Loading */}

            {loading && (

                <div className="status-card">

                    <div className="loader"></div>


                    <h2>

                        Loading menu...

                    </h2>


                    <p>

                        Fetching fresh menu data.

                    </p>

                </div>

            )}



            {/* Error */}

            {error && (

                <div className="status-card error-card">

                    <h2>

                        Unable to fetch menu data.

                    </h2>


                    <p>

                        Please try again later.

                    </p>

                </div>

            )}



            {/* Menu */}

            {!loading &&
                !error &&
                sortedMenu.length > 0 && (

                    <div className="menu-grid">

                        {sortedMenu.map((item) => (

                            <MenuCard
                                key={item.idMeal}
                                item={item}
                            />

                        ))}

                    </div>

                )}



            {/* No Results */}

            {!loading &&
                !error &&
                sortedMenu.length === 0 && (

                    <div className="status-card">

                        <h2>

                            No dishes found.

                        </h2>


                        <p>

                            Try changing your search
                            or price filter.

                        </p>

                    </div>

                )}

        </div>

    );

}


export default MenuAll;