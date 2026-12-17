const CartSummary = ({ state, clickHandler }) => {
  return (
    <aside className="w-full md:w-[35%] lg:w-[25%] px-5 py-4 bg-white rounded-xl shadow">
      <h2 className="text-slate-700 font-bold text-md line-clamp-1 pb-3 border-b border-dashed border-slate-300">
        Order Summary
      </h2>
      <ul className="pt-3 space-y-4">
        <li className="flex items-center justify-between text-orange-600 font-semibold">
          <span className="text-slate-500 font-semibold flex items-center">
            total:
          </span>
          ${state.total}
        </li>
        <li className="flex items-center justify-between text-orange-600 font-semibold">
          <span className="text-slate-500 font-semibold flex items-center">
            Quantity:
          </span>
          {state.itemsCounter}
        </li>
        <li className="flex items-center justify-between text-orange-600 font-semibold">
          <span className="text-slate-500 font-semibold flex items-center">
            Status:
          </span>
          {!state.checkout && "Pending ..."}
        </li>
      </ul>
      <button
        className="flex justify-center items-center gap-x-1.5 w-full bg-orange-600 text-white font-semibold p-3 mt-5 rounded-xl cursor-pointer focus:outline-2 focus:outline-orange-600 focus:outline-offset-2"
        onClick={() => clickHandler("CHECKOUT")}
      >
        Checkout
        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-4 rotate-180"
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
            />
        </svg>
      </button>
    </aside>
  );
};

export default CartSummary;