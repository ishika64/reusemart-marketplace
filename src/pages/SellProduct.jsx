import { useContext, useState } from "react";
import { ProductContext } from "../context/ProductContext";
import { useNavigate } from "react-router-dom";

const SellProduct = () => {
  const { addProduct } = useContext(ProductContext);

  const navigate = useNavigate();

  const [showSuccess, setShowSuccess] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    category: "Electronics",
    description: "",
    image: "",
    seller: "",
    contact: "",
    phone: "",
    condition: "Like New",
    location: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onloadend = () => {
        setFormData({
          ...formData,
          image: reader.result,
        });
      };

      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    addProduct({
      id: Date.now(),
      ...formData,
      status: "Available",
    });

    setShowSuccess(true);

    setTimeout(() => {
      navigate("/");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-emerald-50 py-20 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* LEFT SIDE */}
        <div className="relative rounded-[3rem] overflow-hidden shadow-2xl h-full">
          <img
            src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1400&auto=format&fit=crop"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/60" />

          <div className="relative z-10 p-14 flex flex-col justify-center h-full text-white">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2rem] p-10">
              <p className="uppercase tracking-[6px] text-emerald-300 font-bold mb-5">
                ReuseMart Marketplace
              </p>

              <h1 className="text-6xl font-black leading-tight">
                Sell Your Products Like a Pro
              </h1>

              <p className="text-slate-200 text-lg mt-8 leading-relaxed">
                Reach thousands of buyers instantly with beautiful product
                listings and seamless marketplace experience.
              </p>

              <div className="grid grid-cols-2 gap-5 mt-12">
                <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-lg">
                  <h2 className="text-4xl font-black">50K+</h2>

                  <p className="text-slate-300 mt-2">Buyers Active</p>
                </div>

                <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-lg">
                  <h2 className="text-4xl font-black">12K+</h2>

                  <p className="text-slate-300 mt-2">Products Sold</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-white rounded-[3rem] shadow-2xl p-10 lg:p-14 border border-slate-200">
          <div className="mb-10">
            <h1 className="text-5xl font-black text-slate-900">Post Product</h1>

            <p className="text-slate-500 mt-4 text-lg">
              Fill all details carefully to create a professional product
              listing.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block mb-3 font-bold text-slate-700">
                  Product Name
                </label>

                <input
                  name="title"
                  onChange={handleChange}
                  required
                  placeholder="iPhone 14 Pro Max"
                  className="w-full p-4 rounded-2xl border-2 border-slate-200 focus:border-emerald-500 outline-none transition bg-slate-50"
                />
              </div>

              <div>
                <label className="block mb-3 font-bold text-slate-700">
                  Price
                </label>

                <input
                  name="price"
                  onChange={handleChange}
                  required
                  placeholder="$999"
                  className="w-full p-4 rounded-2xl border-2 border-slate-200 focus:border-emerald-500 outline-none transition bg-slate-50"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block mb-3 font-bold text-slate-700">
                  Category
                </label>

                <select
                  name="category"
                  onChange={handleChange}
                  className="w-full p-4 rounded-2xl border-2 border-slate-200 focus:border-emerald-500 outline-none transition bg-slate-50"
                >
                  <option>Electronics</option>
                  <option>Gaming</option>
                  <option>Fashion</option>
                  <option>Mobiles</option>
                </select>
              </div>

              <div>
                <label className="block mb-3 font-bold text-slate-700">
                  Condition
                </label>

                <select
                  name="condition"
                  onChange={handleChange}
                  className="w-full p-4 rounded-2xl border-2 border-slate-200 focus:border-emerald-500 outline-none transition bg-slate-50"
                >
                  <option>Like New</option>
                  <option>Good</option>
                  <option>Fair</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block mb-3 font-bold text-slate-700">
                Description
              </label>

              <textarea
                name="description"
                onChange={handleChange}
                required
                placeholder="Describe your product..."
                className="w-full p-4 rounded-2xl border-2 border-slate-200 focus:border-emerald-500 outline-none transition bg-slate-50 h-40"
              />
            </div>

            <div>
              <label className="block mb-3 font-bold text-slate-700">
                Upload Product Image
              </label>

              <input
                type="file"
                accept="image/*"
                onChange={handleImage}
                className="w-full p-4 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50"
              />
            </div>

            {formData.image && (
              <img
                src={formData.image}
                className="w-full h-72 object-cover rounded-[2rem] shadow-lg"
              />
            )}

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block mb-3 font-bold text-slate-700">
                  Seller Name
                </label>

                <input
                  name="seller"
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full p-4 rounded-2xl border-2 border-slate-200 focus:border-emerald-500 outline-none transition bg-slate-50"
                />
              </div>

              <div>
                <label className="block mb-3 font-bold text-slate-700">
                  Location
                </label>

                <input
                  name="location"
                  onChange={handleChange}
                  required
                  placeholder="New York"
                  className="w-full p-4 rounded-2xl border-2 border-slate-200 focus:border-emerald-500 outline-none transition bg-slate-50"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block mb-3 font-bold text-slate-700">
                  Email Address
                </label>

                <input
                  name="contact"
                  onChange={handleChange}
                  required
                  placeholder="john@gmail.com"
                  className="w-full p-4 rounded-2xl border-2 border-slate-200 focus:border-emerald-500 outline-none transition bg-slate-50"
                />
              </div>

              <div>
                <label className="block mb-3 font-bold text-slate-700">
                  Phone Number
                </label>

                <input
                  name="phone"
                  onChange={handleChange}
                  required
                  placeholder="+1 555 987654"
                  className="w-full p-4 rounded-2xl border-2 border-slate-200 focus:border-emerald-500 outline-none transition bg-slate-50"
                />
              </div>
            </div>

            <button className="w-full bg-emerald-500 hover:bg-emerald-600 transition text-white py-5 rounded-2xl text-xl font-black shadow-xl">
              Post Product
            </button>
          </form>
        </div>
      </div>

      {showSuccess && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-12 rounded-[2rem] shadow-2xl">
            <h2 className="text-4xl font-black text-emerald-500">
              Product Posted Successfully
            </h2>
          </div>
        </div>
      )}
    </div>
  );
};

export default SellProduct;
