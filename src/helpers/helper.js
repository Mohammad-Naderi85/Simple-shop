export const searchProducts = (products, search) => {
  if (!search) return products;
  const searchedProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search),
  );

  return searchedProducts;
};

export const filterProducts = (products, category) => {
  if (!category) return products;
  const filteredProducts = products.filter(
    (product) => product.category === category,
  );

  return filteredProducts;
};

export const createQueryObject = (currentQuery, newQuery) => {
  if (newQuery.category === "all") {
    const { category, ...rest } = currentQuery;
    return rest;
  }
  if (newQuery.search === "") {
    const { search, ...rest } = currentQuery;
    return rest;
  }

  return { ...currentQuery, ...newQuery };
};

export const getInitialQueries = (searchParams) => {
  let query = {};
  const category = searchParams.get("category");
  const search = searchParams.get("search");
  if(category) query.category = category;
  if(search) query.search = search;

  return query;
};