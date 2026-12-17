import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <main className="max-w-[1300px] mx-auto px-5 text-center flex flex-col justify-center items-center">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-3xs md:w-[500px] text-center stroke-slate-400"
      >
        <path d="M3 8v3a1 1 0 0 0 1 1h3" />
        <path d="M7 8v8" />
        <path d="M17 8v3a1 1 0 0 0 1 1h3" />
        <path d="M21 8v8" />
        <path d="M10 10v4a2 2 0 1 0 4 0v-4a2 2 0 1 0 -4 0" />
      </svg>
      <h1 className="text-2xl md:text-4xl font-bold text-slate-700 -mt-10 md:-mt-24">Page Not Found !!!</h1>
      <p className="mt-3 md:mt-5 text-slate-600 text-md md:text-lg leading-6">The page you're looking for doesn't exist or may have been moved</p>
      <Link to="/products" className="flex items-center gap-x-1.5 mt-3 md:mt-5 bg-orange-600 text-white py-2.5 px-4 rounded-xl cursor-pointer focus:outline-2 focus:outline-orange-600 focus:outline-offset-2">
          Go To Shop
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4 rotate-180">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
          </svg>
      </Link>
    </main>
  );
};

export default NotFoundPage;