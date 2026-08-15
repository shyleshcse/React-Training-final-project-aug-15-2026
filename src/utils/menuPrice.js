function getMenuPrice(itemId) {

    const prices = [
        180,
        220,
        250,
        280,
        320,
        350,
        380,
        420
    ];

    const number = Number(itemId);

    return prices[number % prices.length];
}

export default getMenuPrice;