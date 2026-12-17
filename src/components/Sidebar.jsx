import SearchBox from "./SearchBox";
import CategoryFilter from "./CategoryFilter";

const Sidebar = ({ query, setQuery, search, setSearch }) => {
  return (
    <aside className="w-full md:w-[27%] lg:w-[22%] space-y-5">
      <SearchBox
        setQuery={setQuery}
        search={search}
        setSearch={setSearch}
      />
      <CategoryFilter
        query={query}
        setQuery={setQuery}
      />
    </aside>
  );
};

export default Sidebar;