import { categories } from "../constants/list";
import { createQueryObject } from "../helpers/helper";

const CategoryFilter = ({ query, setQuery }) => {
  const categoriesHandler = (e) => {
    if (e.target.tagName !== "LI") return;
    const category = e.target.innerText.toLowerCase();

    setQuery((query) => createQueryObject(query, { category }));
  };
  return (
    <div className="w-full bg-white rounded-xl py-3 px-4 w-full shadow">
      <h3 className="text-slate-600 text-md font-semibold border-b border-gray-200 pb-2">
        Categories
      </h3>
      <ul className="mt-3" onClick={categoriesHandler}>
        {categories.map((item) => (
          <li
            key={item.id}
            className={`py-2 px-3 text-sm cursor-pointer transition-all hover:text-orange-600 ${item.category.toLowerCase() === query.category ? "bg-orange-200 text-orange-500 rounded-xl" : "text-slate-500"}`}
          >
            {item.category}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoryFilter;