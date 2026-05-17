import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Pagination = ({
  totalProducts,
  productsPerPage,
  currentPage,
  setCurrentPage,
}) => {
  const totalPages = Math.ceil(totalProducts / productsPerPage);

  const pages = [];

  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="flex justify-center items-center gap-3 mt-20 flex-wrap">
      <button
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
        className="w-12 h-12 rounded-2xl bg-white shadow-lg flex items-center justify-center disabled:opacity-40"
      >
        <FaChevronLeft />
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => setCurrentPage(page)}
          className={`w-12 h-12 rounded-2xl font-black transition duration-300 ${
            currentPage === page
              ? "bg-emerald-500 text-white scale-110"
              : "bg-white shadow-lg hover:bg-slate-100"
          }`}
        >
          {page}
        </button>
      ))}

      <button
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
        className="w-12 h-12 rounded-2xl bg-white shadow-lg flex items-center justify-center disabled:opacity-40"
      >
        <FaChevronRight />
      </button>
    </div>
  );
};

export default Pagination;
