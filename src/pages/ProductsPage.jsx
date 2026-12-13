import { useEffect, useState } from "react";
import Card from "../components/Card";
import Loading from "../components/Loading";
import { useProducts } from "../context/ProductsProvider";
import { createQueryObject, filterProducts, getInitialQueries, searchProducts } from "../helpers/helper";
import { useSearchParams } from "react-router-dom";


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

  const searchHandler = (e) => {
    e.preventDefault();
    setQuery((query) => createQueryObject(query, { search }));
  };

  const categoriesHandler = (e) => {
    if(e.target.tagName !== "LI") return;
    const category = e.target.innerText.toLowerCase();

    setQuery((query) => createQueryObject(query, { category }));
    console.log(query)
  };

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
          {/* SideBar */}
          <aside className="w-1/6 space-y-5">
            <form className="relative" onSubmit={searchHandler}>
              <input
                type="text"
                placeholder="Search ..."
                className="bg-white rounded-xl text-md text-slate-600 py-3 pr-3 pl-4 shadow focus:outline-orange-600 focus:outline-2 focus:outline-offset-4"
                value={search}
                onChange={(e) => setSearch(e.target.value.toLowerCase().trim())}
              />
              <button type="submit" className="text-slate-400 absolute top-3 right-3 cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                </svg>
              </button>
            </form>

            <div className="bg-white rounded-xl py-3 px-4 w-full shadow">
              <h3 className="text-slate-600 text-md font-semibold border-b border-gray-200 pb-2">Categories</h3>
              <ul className="space-y-3 mt-3" onClick={categoriesHandler}>
                <li className="text-sm text-slate-500 cursor-pointer transition-all hover:text-orange-600">All</li>
                <li className="text-sm text-slate-500 cursor-pointer transition-all hover:text-orange-600">Electronics</li>
                <li className="text-sm text-slate-500 cursor-pointer transition-all hover:text-orange-600">Jewelery</li>
                <li className="text-sm text-slate-500 cursor-pointer transition-all hover:text-orange-600">Men's Clothing</li>
                <li className="text-sm text-slate-500 cursor-pointer transition-all hover:text-orange-600">Women's Clothing</li>
              </ul>
            </div>
          </aside>
          <main className="w-5/6">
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