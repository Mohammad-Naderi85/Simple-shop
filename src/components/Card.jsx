import { Link } from "react-router-dom";
import { useCart } from "../context/CartProvider";
import { productQuantity } from "../helpers/helper";

const Card = ({ data }) => {
  const [state, dispatch] = useCart();

  const quantity = productQuantity(state, data.id);

  const clickHandler = (type) => {
    dispatch({ type, payload: data });
  };
  
  return (
    <article className="bg-white pt-5 pb-4 px-5 shadow rounded-lg relative flex flex-col justify-between">
      <div className="w-full">
        <Link to={`/products/${data.id}`}>
          <img
            src={data.image}
            alt={data.title}
            className="w-full h-44 object-contain mx-auto text-center"
          />
        </Link>
        <h3 className="line-clamp-1 font-semibold text-slate-700 mt-5 transition-all hover:text-orange-600"><Link to={`/products/${data.id}`}>{data.title}</Link></h3>
        <div className="absolute top-3 inline-flex items-center gap-x-1 text-xs bg-orange-200 text-orange-500 w-auto rounded-full px-2 pt-[4px] pb-[5px]">
            {/* <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6Z" />
            </svg> */}
            <span className="-mb-[.5px]">{data.category}</span>
        </div>
      </div>
      <div className="flex justify-between items-center mt-5">
        <p className="font-semibold text-slate-600">${data.price}</p>

        <div className="flex items-center gap-x-2">
          {quantity === 1 && (
            <button className="bg-orange-600 text-white p-1 rounded-md cursor-pointer focus:outline-2 focus:outline-orange-600 focus:outline-offset-2" onClick={() => clickHandler("REMOVE_ITEM")}>
              {/* Remove Button */}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                </svg>
            </button>
          )}
          {quantity > 1 && (
            <button className="bg-orange-600 text-white p-1 rounded-md cursor-pointer focus:outline-2 focus:outline-orange-600 focus:outline-offset-2" onClick={() => clickHandler("DECREASE")}>
              {/* Decrese Button */}
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
              </svg>
            </button>
          )}
          {!!quantity && (<span className="text-slate-600">{quantity}</span>)}
          
          {quantity === 0 ? (
            <button className="bg-orange-600 text-white p-2 rounded-xl cursor-pointer focus:outline-2 focus:outline-orange-600 focus:outline-offset-2" onClick={() => clickHandler("ADD_ITEM")}>
              {/* Add Button */}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                </svg>
            </button>
          ) : (
            <button className="bg-orange-600 text-white p-1 rounded-md cursor-pointer focus:outline-2 focus:outline-orange-600 focus:outline-offset-2" onClick={() => clickHandler("INCREASE")}>
              {/* Increse Button */}
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            </button>
          )}

          
          
          
        </div>
      </div>
    </article>
  );
};

export default Card;