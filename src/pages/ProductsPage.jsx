import { useEffect, useState } from "react";
import Card from "../components/Card";
import Loading from "../components/Loading";
import { useProducts } from "../context/ProductsProvider";
import { filterProducts, getInitialQueries, searchProducts } from "../helpers/helper";
import { useSearchParams } from "react-router-dom";
import Sidebar from "../components/SideBar";


const ProductsPage = () => {
  const products = useProducts();

  const [displayedProducts, setDisplayedProducts] = useState([]);
  const [query, setQuery] = useState({});
  const [search, setSearch] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    setDisplayedProducts(products);
    setQuery(getInitialQueries(searchParams));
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
      <h1 className="text-center font-bold text-slate-700 text-3xl">Products</h1>

      {!displayedProducts.length ? (
          <Loading
            size="96"
            color="#f54a00"
            strokeWidth="3"
          />
      ) : (
        <section className="flex justify-between gap-x-10 mt-10">
          <Sidebar
            query={query}
            setQuery={setQuery}
            search={search}
            setSearch={setSearch}
          />
          <main className="w-[78%]">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {displayedProducts.map((product) => (
                <Card key={product.id} data={product} />
              ))}
            </div>
          </main>
        </section>
      )}
    </div>
  );
};

export default ProductsPage;