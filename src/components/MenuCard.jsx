import { Link } from "react-router-dom";
import { useState } from "react";

import { useOrder } from "../context/OrderContext";
import getMenuPrice from "../utils/menuPrice";


function MenuCard({ item }) {

    const { dispatch } = useOrder();

    const [showMessage, setShowMessage] =
        useState(false);


    const price = getMenuPrice(item.idMeal);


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


        setShowMessage(true);


        setTimeout(() => {

            setShowMessage(false);

        }, 2500);

    }


    return (

        <div className="menu-card">


            <div className="menu-image-wrapper">

                <img
                    src={item.strMealThumb}
                    alt={item.strMeal}
                    className="menu-image"
                />


                <span className="menu-price">

                    ₹{price}

                </span>

            </div>



            <div className="menu-card-content">


                <span className="menu-category">

                    CHEF'S SPECIAL

                </span>


                <h3>

                    {item.strMeal}

                </h3>


                <p>

                    Freshly prepared with carefully
                    selected ingredients.

                </p>



                <div className="menu-card-actions">


                    <Link
                        to={`/menu/item/${item.idMeal}`}
                        className="details-link"
                    >

                        View Details

                    </Link>



                    <button
                        onClick={addToOrder}
                        className="add-button"
                    >

                        Add to Order

                    </button>


                </div>

            </div>



            {showMessage && (

                <div className="order-success-message">


                    <span className="success-check">

                        ✓

                    </span>


                    <div>

                        <strong>

                            Added Successfully

                        </strong>


                        <p>

                            {item.strMeal} added to your order.

                        </p>

                    </div>


                </div>

            )}

        </div>

    );

}


export default MenuCard;