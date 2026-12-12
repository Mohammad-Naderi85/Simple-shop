export const searchProducts = (products, search) => {
    if(!search) return products;
    const searchedProducts = products.filter((product) => product.title.toLowerCase().includes(search));

    return searchedProducts;
};

export const filterProducts = (products, category) => {
    if(!category) return products;
    const filteredProducts = products.filter((product) => product.category === category);

    return filteredProducts;
};