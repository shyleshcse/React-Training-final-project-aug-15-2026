import { useEffect, useState } from "react";

function useMenu(url) {

    const [menu, setMenu] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        setLoading(true);
        setError("");

        fetch(url)

            .then((response) => {

                if (!response.ok) {
                    throw new Error("Unable to fetch menu.");
                }

                return response.json();

            })

            .then((data) => {

                if (data.meals) {
                    setMenu(data.meals);
                } else {
                    setMenu([]);
                }

                setLoading(false);

            })

            .catch(() => {

                setError("Unable to fetch menu data.");
                setLoading(false);

            });

    }, [url]);

    return {
        menu,
        loading,
        error
    };
}

export default useMenu;