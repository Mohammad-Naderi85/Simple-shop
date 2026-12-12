import { useState } from "react";
import Card from "../components/Card";
import Loading from "../components/Loading";
import { useProducts } from "../context/ProductsProvider";


const ProductsPage = () => {
  const [search, setSearch] = useState("");
  const products = useProducts();


  const searchHandler = (e) => {
    e.preventDefault();
    console.log(search);
  };

  return (
    <div className="max-w-[1300px] mx-auto px-5 py-10">
      <h1 className="text-center font-bold text-slate-700 text-3xl">Products</h1>

      {!products.length ? (
          <Loading
            size="96"
            color="#f54a00"
            strokeWidth="3"
          />
      ) : (
        <section className="flex justify-between gap-x-10 mt-10">
          {/* SideBar */}
          <aside className="w-1/6">
            <form className="relative" onSubmit={searchHandler}>
              <input
                type="text"
                placeholder="Search ..."
                className="bg-white rounded-xl text-md text-slate-600 py-3 px-5 shadow focus:outline-orange-600 focus:outline-2 focus:outline-offset-4"
                value={search}
                onChange={(e) => setSearch(e.target.value.toLowerCase().trim())}
              />
              <button type="submit" className="text-slate-400 absolute top-3 right-0 cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                </svg>
              </button>
            </form>
          </aside>
          <main className="w-5/6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {products.map((product) => (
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