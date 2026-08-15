import { useOrder } from "../context/OrderContext";

function OrderItem({ item }) {

    const { dispatch } = useOrder();

    return (
        <div className="order-item">

            <img
                src={item.image}
                alt={item.name}
            />


            <div className="order-item-info">

                <h3>
                    {item.name}
                </h3>

                <p>
                    ₹{item.price} each
                </p>

            </div>


            <div className="quantity-controls">

                <button
                    onClick={() =>
                        dispatch({
                            type: "DECREASE_QUANTITY",
                            id: item.id
                        })
                    }
                >
                    −
                </button>


                <span>
                    {item.quantity}
                </span>


                <button
                    onClick={() =>
                        dispatch({
                            type: "INCREASE_QUANTITY",
                            id: item.id
                        })
                    }
                >
                    +
                </button>

            </div>


            <strong className="order-item-total">
                ₹{item.price * item.quantity}
            </strong>


            <button
                className="remove-button"
                onClick={() =>
                    dispatch({
                        type: "REMOVE_ITEM",
                        id: item.id
                    })
                }
            >
                Remove
            </button>

        </div>
    );
}

export default OrderItem;