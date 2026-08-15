import { Link } from "react-router-dom";
import { useState } from "react";

import OrderItem from "../components/OrderItem";
import { useOrder } from "../context/OrderContext";

function Orders() {

    const { items, dispatch } = useOrder();

    const [orderPlaced, setOrderPlaced] = useState(false);


    const total = items.reduce(
        (sum, item) =>
            sum + item.price * item.quantity,
        0
    );


    // Order successfully placed
    if (orderPlaced) {

        return (
            <main className="status-page">

                <div className="success-icon">
                    ✓
                </div>

                <h1>
                    Order Placed Successfully!
                </h1>

                <p>
                    Thank you for ordering from Royal Table.
                    Your order has been confirmed.
                </p>

                <Link
                    to="/menu"
                    className="primary-button"
                >
                    Order More Food
                </Link>

            </main>
        );
    }


    // Empty order
    if (items.length === 0) {

        return (
            <main className="status-page">

                <div className="empty-order-icon">
                    🛒
                </div>

                <h1>
                    Your Order is Empty
                </h1>

                <p>
                    Add delicious dishes from our menu
                    to get started.
                </p>

                <Link
                    to="/menu"
                    className="primary-button"
                >
                    Explore Menu
                </Link>

            </main>
        );
    }


    // Normal order page
    return (
        <main className="page">

            <section className="page-header">

                <span className="page-label">
                    YOUR ORDER
                </span>

                <h1>
                    Order Summary
                </h1>

                <p>
                    Review your selected dishes before
                    placing your order.
                </p>

            </section>


            <div className="order-layout">


                {/* Order Items */}

                <div className="order-list">

                    {items.map((item) => (

                        <OrderItem
                            key={item.id}
                            item={item}
                        />

                    ))}

                </div>


                {/* Order Summary */}

                <div className="order-summary">

                    <h2>
                        Order Summary
                    </h2>


                    <div className="summary-row">

                        <span>
                            Items
                        </span>

                        <span>
                            {items.reduce(
                                (total, item) =>
                                    total + item.quantity,
                                0
                            )}
                        </span>

                    </div>


                    <div className="summary-row">

                        <span>
                            Total
                        </span>

                        <strong>
                            ₹{total}
                        </strong>

                    </div>


                    {/* Place Order */}

                    <button
                        className="primary-button full-button"
                        onClick={() => {

                            setOrderPlaced(true);

                            dispatch({
                                type: "CLEAR_ORDER"
                            });

                        }}
                    >
                        Place Order
                    </button>


                    {/* Clear Order */}

                    <button
                        className="clear-button"
                        onClick={() =>
                            dispatch({
                                type: "CLEAR_ORDER"
                            })
                        }
                    >
                        Clear Order
                    </button>

                </div>

            </div>

        </main>
    );
}

export default Orders;