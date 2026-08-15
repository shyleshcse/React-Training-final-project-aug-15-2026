import {
    createContext,
    useContext,
    useReducer
} from "react";

const OrderContext = createContext();

const initialState = {
    items: []
};

function orderReducer(state, action) {

    if (action.type === "ADD_ITEM") {

        const existingItem = state.items.find(
            (item) => item.id === action.item.id
        );

        if (existingItem) {

            return {
                ...state,

                items: state.items.map((item) =>
                    item.id === action.item.id
                        ? {
                            ...item,
                            quantity: item.quantity + 1
                        }
                        : item
                )
            };

        }

        return {
            ...state,

            items: [
                ...state.items,
                {
                    ...action.item,
                    quantity: 1
                }
            ]
        };
    }


    if (action.type === "INCREASE_QUANTITY") {

        return {
            ...state,

            items: state.items.map((item) =>
                item.id === action.id
                    ? {
                        ...item,
                        quantity: item.quantity + 1
                    }
                    : item
            )
        };
    }


    if (action.type === "DECREASE_QUANTITY") {

        return {
            ...state,

            items: state.items
                .map((item) =>
                    item.id === action.id
                        ? {
                            ...item,
                            quantity: item.quantity - 1
                        }
                        : item
                )
                .filter((item) => item.quantity > 0)
        };
    }


    if (action.type === "REMOVE_ITEM") {

        return {
            ...state,

            items: state.items.filter(
                (item) => item.id !== action.id
            )
        };
    }


    if (action.type === "CLEAR_ORDER") {

        return {
            items: []
        };
    }


    return state;
}


function OrderProvider({ children }) {

    const [state, dispatch] = useReducer(
        orderReducer,
        initialState
    );

    return (
        <OrderContext.Provider
            value={{
                items: state.items,
                dispatch
            }}
        >
            {children}
        </OrderContext.Provider>
    );
}


export function useOrder() {
    return useContext(OrderContext);
}


export default OrderProvider;