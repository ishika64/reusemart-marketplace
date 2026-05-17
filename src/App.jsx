import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ConfirmModal from "./components/ConfirmModal";

import Home from "./pages/Home";
import Categories from "./pages/Categories";
import ProductDetails from "./pages/ProductDetails";
import SellProduct from "./pages/SellProduct";
import About from "./pages/About";

import ProductProvider from "./context/ProductContext";

const App = () => {
  return (
    <ProductProvider>
      <div className="bg-slate-100 min-h-screen">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/sell" element={<SellProduct />} />
          <Route path="/about" element={<About />} />
        </Routes>

        <ConfirmModal />

        <Footer />
      </div>
    </ProductProvider>
  );
};

export default App;
