import { Link } from "react-router-dom";
import { FaArrowRight, FaShieldAlt, FaTruck, FaRecycle } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] overflow-hidden bg-slate-950 text-white">
      <img
        src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1600&auto=format&fit=crop"
        className="absolute inset-0 w-full h-full object-cover opacity-25"
      />

      <div className="relative max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-20 items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-400/20 text-emerald-300 px-5 py-2 rounded-full mb-6">
            Trusted Second-Hand Marketplace
          </div>

          <h1 className="text-6xl lg:text-7xl font-black leading-tight mb-8">
            Buy & Sell
            <span className="block text-emerald-400">Pre-Owned Products</span>
          </h1>

          <p className="text-xl text-slate-300 leading-relaxed max-w-xl mb-10">
            Discover verified electronics, gaming accessories, fashion products,
            and premium gadgets from trusted sellers worldwide.
          </p>

          <div className="flex flex-wrap gap-5 mb-14">
            <Link
              to="/categories"
              className="bg-emerald-500 hover:bg-emerald-600 transition px-8 py-4 rounded-2xl font-bold flex items-center gap-3 shadow-2xl"
            >
              Explore Products
              <FaArrowRight />
            </Link>

            <Link
              to="/sell"
              className="border border-white/20 hover:bg-white/10 transition px-8 py-4 rounded-2xl font-bold"
            >
              Sell Product
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-xl p-5 rounded-2xl border border-white/10">
              <FaShieldAlt className="text-emerald-400 text-2xl mb-3" />
              <h3 className="font-bold text-lg">Verified Sellers</h3>
            </div>

            <div className="bg-white/10 backdrop-blur-xl p-5 rounded-2xl border border-white/10">
              <FaTruck className="text-emerald-400 text-2xl mb-3" />
              <h3 className="font-bold text-lg">Fast Delivery</h3>
            </div>

            <div className="bg-white/10 backdrop-blur-xl p-5 rounded-2xl border border-white/10">
              <FaRecycle className="text-emerald-400 text-2xl mb-3" />
              <h3 className="font-bold text-lg">Eco Friendly</h3>
            </div>
          </div>
        </div>

        <div className="hidden lg:block">
          <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-[2rem] p-6 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop"
              className="rounded-[2rem] h-[500px] w-full object-cover"
            />

            <div className="flex justify-between items-center mt-6">
              <div>
                <h2 className="text-3xl font-black">Nike Air Jordan</h2>
                <p className="text-slate-300 mt-2">Like New Condition</p>
              </div>

              <div>
                <p className="text-4xl font-black text-emerald-400">$180</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
