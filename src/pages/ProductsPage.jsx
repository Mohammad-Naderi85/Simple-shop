import { useEffect, useState } from "react";
import Card from "../components/Card";
import Loading from "../components/Loading";
import { useProducts } from "../context/ProductsProvider";
import {
  filterProducts,
  getInitialQueries,
  searchProducts,
} from "../helpers/helper";
import { useSearchParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";

const ProductsPage = () => {
  const products = useProducts();

  const [displayedProducts, setDisplayedProducts] = useState([]);
  const [query, setQuery] = useState({});
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    if (products.length) {
      setDisplayedProducts(products);
      setQuery(getInitialQueries(searchParams));
      setIsLoading(false);
    };
  }, [products]);

  useEffect(() => {
    setSearchParams(query);
    setSearch(query.search || "");
    let finalProducts = searchProducts(products, query.search);
    finalProducts = filterProducts(finalProducts, query.category);
    setDisplayedProducts(finalProducts);
  }, [query]);

  return (
    <div className="max-w-[1300px] mx-auto px-5 py-10">
      <h1 className="text-center font-bold text-slate-700 text-2xl md:text-3xl">
        Products
      </h1>
      {isLoading ? (
        <Loading size="96" color="#f54a00" strokeWidth="3" />
      ) : (
        <>
          <section className="flex flex-col md:flex-row justify-between gap-x-10 gap-y-10 mt-10">
            <Sidebar
              query={query}
              setQuery={setQuery}
              search={search}
              setSearch={setSearch}
            />
            <main className="w-full md:w-[73%] lg:w-[78%]">
              {displayedProducts.length ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                  {displayedProducts.map((product) => (
                    <Card key={product.id} data={product} />
                  ))}
                </div>
              ) : (
                <p className="text-xl text-center text-slate-600">Not Found !</p>
              )}
            </main>
          </section>
        </>
      )}
    </div>
  );
};

export default ProductsPage;