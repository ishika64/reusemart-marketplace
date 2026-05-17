import { useContext, useState } from "react";
import { ProductContext } from "../context/ProductContext";

const ProductForm = () => {
  const { addProduct } = useContext(ProductContext);

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    seller: "",
    contact: "",
    phone: "",
    description: "",
    condition: "Good",
    image: "/images/camera.jpg",
    status: "Available",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    addProduct({
      id: Date.now(),
      ...formData,
    });
  };

  return (
    <div className="flex justify-center py-10">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-xl space-y-4"
      >
        <h2 className="text-3xl font-bold text-center">Sell Product</h2>

        <input
          type="text"
          name="title"
          placeholder="Product Title"
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="price"
          placeholder="Price"
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="seller"
          placeholder="Seller Name"
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="email"
          name="contact"
          placeholder="Seller Email"
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <button className="w-full bg-blue-600 text-white py-3 rounded-lg">
          Post Product
        </button>
      </form>
    </div>
  );
};

export default ProductForm;
