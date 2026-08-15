import {
    Link,
    useNavigate,
    useParams
} from "react-router-dom";

import useMenu from "../hooks/useMenu";
import { useOrder } from "../context/OrderContext";
import getMenuPrice from "../utils/menuPrice";


function MenuItemDetails() {

    const { itemId } = useParams();

    const navigate = useNavigate();

    const { dispatch } = useOrder();


    const {
        menu,
        loading,
        error
    } = useMenu(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${itemId}`
    );



    if (loading) {

        return (

            <div className="status-page">

                <div className="loader"></div>

                <h2>
                    Loading dish details...
                </h2>

            </div>

        );

    }



    if (error) {

        return (

            <div className="status-page">

                <h2>
                    Unable to fetch dish details.
                </h2>


                <Link
                    to="/menu"
                    className="primary-button"
                >
                    Back to Menu
                </Link>

            </div>

        );

    }



    const item = menu[0];



    if (!item) {

        return (

            <div className="status-page">

                <h1>
                    Dish Not Found
                </h1>


                <Link
                    to="/menu"
                    className="primary-button"
                >
                    Back to Menu
                </Link>

            </div>

        );

    }



    const price =
        getMenuPrice(item.idMeal);



    function addToOrder() {

        dispatch({

            type: "ADD_ITEM",

            item: {

                id: item.idMeal,

                name: item.strMeal,

                image: item.strMealThumb,

                price: price

            }

        });


        navigate("/orders");

    }



    return (

        <main className="page">


            <div className="details-wrapper">


                <Link
                    to="/menu"
                    className="back-link"
                >
                    ← Back to Menu
                </Link>



                <div className="dish-details-card">


                    <img
                        src={item.strMealThumb}
                        alt={item.strMeal}
                        className="dish-details-image"
                    />



                    <div className="dish-details-content">


                        <span className="page-label">

                            SIGNATURE DISH

                        </span>


                        <h1>

                            {item.strMeal}

                        </h1>



                        <div className="dish-meta">


                            <span>

                                {item.strCategory}

                            </span>


                            <span>

                                {item.strArea}

                            </span>


                            <strong>

                                ₹{price}

                            </strong>


                        </div>



                        <h3>

                            About this dish

                        </h3>


                        <p>

                            {item.strInstructions}

                        </p>



                        <button
                            onClick={addToOrder}
                            className="primary-button"
                        >

                            Add to Order

                        </button>


                    </div>

                </div>

            </div>

        </main>

    );

}


export default MenuItemDetails;