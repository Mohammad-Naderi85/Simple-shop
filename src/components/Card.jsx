import { Link } from "react-router-dom";
import { useCart } from "../context/CartProvider";

const Card = ({ data }) => {
  const [state, dispatch] = useCart();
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
        <button className="bg-orange-600 text-white px-2 py-2 rounded-xl cursor-pointer focus:outline-2 focus:outline-orange-600 focus:outline-offset-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
            </svg>
        </button>
      </div>
    </article>
  );
};

export default Card;