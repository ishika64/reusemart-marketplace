import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import { Link } from "react-router-dom";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaTrash,
  FaMapMarkerAlt,
} from "react-icons/fa";

const ProductCard = ({ product }) => {
  const { deleteProduct } = useContext(ProductContext);

  return (
    <div className="bg-white rounded-[2rem] overflow-hidden border border-slate-200 hover:shadow-2xl transition duration-300 group">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-60 object-cover group-hover:scale-105 transition duration-500"
        />

        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-lg px-4 py-2 rounded-full text-sm font-bold shadow-lg">
          {product.category}
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-slate-900 line-clamp-1">
              {product.title}
            </h2>

            <div className="flex items-center gap-2 text-slate-500 mt-2 text-sm">
              <FaMapMarkerAlt className="text-emerald-500" />
              {product.location}
            </div>
          </div>

          <div className="bg-emerald-100 text-emerald-600 px-3 py-2 rounded-xl text-sm font-bold whitespace-nowrap">
            {product.condition}
          </div>
        </div>

        <p className="text-4xl font-black text-emerald-600 mt-6">
          {product.price}
        </p>

        <p className="text-slate-600 mt-4 leading-relaxed text-sm min-h-[70px] line-clamp-3">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-6">
          <div className="text-sm text-slate-500 font-semibold">
            Seller: {product.seller}
          </div>

          <div
            className={`px-4 py-2 rounded-full text-sm font-bold ${
              product.status === "Sold"
                ? "bg-red-100 text-red-600"
                : "bg-emerald-100 text-emerald-600"
            }`}
          >
            {product.status}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-6">
          <a
            href={`mailto:${product.contact}`}
            className="bg-slate-900 text-white py-3 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-black transition"
          >
            <FaEnvelope /> Email
          </a>

          <a
            href={`tel:${product.phone}`}
            className="bg-emerald-500 text-white py-3 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-600 transition whitespace-nowrap"
          >
            <FaPhoneAlt /> Call
          </a>
        </div>

        <Link
          to={`/product/${product.id}`}
          className="block mt-4 bg-blue-600 hover:bg-blue-700 transition text-white py-3 rounded-2xl font-bold text-center"
        >
          View Details
        </Link>

        <button
          onClick={() => deleteProduct(product.id)}
          className="w-full mt-4 bg-red-500 hover:bg-red-600 transition text-white py-3 rounded-2xl font-bold flex items-center justify-center gap-2"
        >
          <FaTrash /> Delete Product
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
