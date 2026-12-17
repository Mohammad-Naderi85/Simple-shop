import { Link } from "react-router-dom";

const BasketCard = ({ data, clickHandler }) => {
  return (
    <article className="flex flex-col sm:flex-row justify-center sm:justify-between items-center gap-x-10 gap-y-3 border border-gray-200 rounded-xl p-5">
      <Link to={`/products/${data.id}`}>
        <img
          src={data.image}
          alt={data.title}
          className="w-full w-32 h-32 sm:w-16 sm:h-16 object-contain"
        />
      </Link>
      <h4 className="text-center text-slate-700 font-semibold text-md line-clamp-1">
        <Link to={`/products/${data.id}`}>{data.title}</Link>
      </h4>
      <div className="flex items-center gap-x-4">
        <p className="text-slate-600 font-semibold">${data.price * data.quantity}</p>
        <div className="flex items-center gap-x-2">
          {data.quantity === 1 && (
            <button
              className="bg-orange-600 text-white p-1 rounded-md cursor-pointer focus:outline-2 focus:outline-orange-600 focus:outline-offset-2"
              onClick={() => clickHandler("REMOVE_ITEM", data)}
            >
              {/* Remove Button */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                />
              </svg>
            </button>
          )}
          {data.quantity > 1 && (
            <button
              className="bg-orange-600 text-white p-1 rounded-md cursor-pointer focus:outline-2 focus:outline-orange-600 focus:outline-offset-2"
              onClick={() => clickHandler("DECREASE", data)}
            >
              {/* Decrese Button */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
              </svg>
            </button>
          )}
          {!!data.quantity && <span className="text-slate-600">{data.quantity}</span>}

          {data.quantity >= 1 && (
            <button
              className="bg-orange-600 text-white p-1 rounded-md cursor-pointer focus:outline-2 focus:outline-orange-600 focus:outline-offset-2"
              onClick={() => clickHandler("INCREASE", data)}
            >
              {/* Increse Button */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4.5v15m7.5-7.5h-15"
                />
              </svg>
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default BasketCard;