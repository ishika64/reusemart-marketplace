import { useParams } from "react-router-dom";
import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";

const ProductDetails = () => {
  const { id } = useParams();

  const { products } = useContext(ProductContext);

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-4xl font-black">
        Product Not Found
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16">
      <div>
        <img
          src={product.image}
          className="w-full h-[700px] object-cover rounded-[2rem] shadow-2xl"
        />
      </div>

      <div>
        <div className="flex gap-4 mb-6">
          <span className="bg-emerald-100 text-emerald-600 px-5 py-2 rounded-full font-bold">
            {product.category}
          </span>

          <span className="bg-slate-200 text-slate-700 px-5 py-2 rounded-full font-bold">
            {product.condition}
          </span>
        </div>

        <h1 className="text-6xl font-black leading-tight">{product.title}</h1>

        <p className="text-5xl font-black text-emerald-500 mt-8">
          {product.price}
        </p>

        <p className="text-lg text-slate-600 leading-relaxed mt-8">
          {product.description}
        </p>

        <div className="bg-white rounded-[2rem] p-8 shadow-xl mt-10 space-y-5">
          <p>
            <strong>Seller:</strong> {product.seller}
          </p>
          <p>
            <strong>Email:</strong> {product.contact}
          </p>
          <p>
            <strong>Phone:</strong> {product.phone}
          </p>
          <p>
            <strong>Location:</strong> {product.location}
          </p>
          <p>
            <strong>Status:</strong> {product.status}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5 mt-10">
          <a
            href={`mailto:${product.contact}`}
            className="bg-slate-900 text-white py-4 rounded-2xl text-center font-bold"
          >
            Contact Seller
          </a>

          <a
            href={`tel:${product.phone}`}
            className="bg-emerald-500 text-white py-4 rounded-2xl text-center font-bold"
          >
            Call Seller
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
