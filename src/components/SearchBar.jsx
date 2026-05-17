const SearchBar = ({ search, setSearch }) => {
  return (
    <input
      type="text"
      placeholder="Search products..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full max-w-2xl mx-auto block bg-white p-5 rounded-2xl shadow-lg outline-none"
    />
  );
};

export default SearchBar;
