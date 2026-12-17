import { Link } from "react-router-dom";
import { useCart } from "../context/CartProvider";
import BasketCard from "../components/BasketCard";
import emptyCart from "../assets/empty-cart.webp"
import CartSummary from "../components/CartSummary";

const CartPage = () => {
  const [state, dispatch] = useCart();

  const clickHandler = (type, payload) => dispatch({ type, payload });

  return (
    <div className="max-w-[1300px] mx-auto px-5 py-10 w-full">
      {!state.selectedItems.length ? (
        <main className="flex flex-col justify-center items-center text-center">
          <img src={emptyCart} alt="Empty Cart" />
          <h1 className="text-4xl font-bold text-slate-700 mt-5">Your Cart is Empty!</h1>
          <p className="mt-5 text-slate-600 text-lg">Start shopping and add your favorite items !</p>
          <Link to="/products" className="flex items-center gap-x-1.5 mt-5 bg-orange-600 text-white py-2.5 px-4 rounded-xl cursor-pointer focus:outline-2 focus:outline-orange-600 focus:outline-offset-2">
              Go To Shop
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4 rotate-180">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
              </svg>
          </Link>
        </main>
      ): (
        <>
          <Link
            to="/products"
            className="mb-5 inline-flex justify-start w-auto items-center gap-x-1.5 text-sm text-slate-500 transition-all hover:text-orange-500"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
              />
            </svg>
            Back To Shop
          </Link>
          <section className="w-full flex flex-col-reverse md:flex-row items-start justify-between gap-x-5 gap-y-8">
            <CartSummary state={state} clickHandler={clickHandler} />
            <main className="w-full md:w-[65%] lg:w-[75%] flex flex-col justify-between bg-white rounded-xl p-5 space-y-5 shadow">
              {JSON.parse(localStorage.getItem("products")).selectedItems.map((product) => (
                <BasketCard key={product.id} data={product} clickHandler={clickHandler} />
              ))}
            </main>
          </section>
        </>
      )}
    </div>
  );
};

export default CartPage;