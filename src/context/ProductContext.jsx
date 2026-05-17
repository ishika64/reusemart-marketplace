import { createContext, useState } from "react";
import productsData from "../data/products";

export const ProductContext = createContext();

const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem("products");

    return savedProducts ? JSON.parse(savedProducts) : productsData;
  });

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [deleteId, setDeleteId] = useState(null);

  const addProduct = (product) => {
    const updatedProducts = [product, ...products];

    setProducts(updatedProducts);

    localStorage.setItem("products", JSON.stringify(updatedProducts));
  };

  const deleteProduct = (id) => {
    setDeleteId(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    const updatedProducts = products.filter((item) => item.id !== deleteId);

    setProducts(updatedProducts);

    localStorage.setItem("products", JSON.stringify(updatedProducts));

    setShowDeleteModal(false);
  };

  const buyProduct = (product) => {
    const updatedProducts = products.map((item) =>
      item.id === product.id ? { ...item, status: "Sold" } : item,
    );

    setProducts(updatedProducts);

    localStorage.setItem("products", JSON.stringify(updatedProducts));
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        addProduct,
        deleteProduct,
        buyProduct,
        showDeleteModal,
        setShowDeleteModal,
        confirmDelete,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export default ProductProvider;
