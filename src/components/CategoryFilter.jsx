const CategoryFilter = ({ selected, setSelected }) => {
  const categories = ["All", "Electronics", "Gaming", "Fashion", "Mobiles"];

  return (
    <div className="flex flex-wrap justify-center gap-4 mt-8">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setSelected(category)}
          className={`px-6 py-3 rounded-2xl font-semibold transition ${
            selected === category
              ? "bg-emerald-500 text-white"
              : "bg-white shadow"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
