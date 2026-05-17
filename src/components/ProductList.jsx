import { useContext, useState } from "react";
import { ProductContext } from "../context/ProductContext";
import ProductCard from "./ProductCard";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import Pagination from "./Pagination";

const ProductList = () => {
  const { products } = useContext(ProductContext);

  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 8;

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .trim()
      .includes(search.toLowerCase().trim());

    const matchesCategory = selected === "All" || product.category === selected;

    return matchesSearch && matchesCategory;
  });

  const lastIndex = currentPage * productsPerPage;
  const firstIndex = lastIndex - productsPerPage;

  const currentProducts = filteredProducts.slice(firstIndex, lastIndex);

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <SearchBar search={search} setSearch={setSearch} />

      <CategoryFilter selected={selected} setSelected={setSelected} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">
        {currentProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <Pagination
        totalProducts={filteredProducts.length}
        productsPerPage={productsPerPage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
};

export default ProductList;
