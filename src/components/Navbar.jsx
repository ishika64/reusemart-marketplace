import { Link } from "react-router-dom";
import { FaRecycle } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <div className="flex items-center gap-3 text-3xl font-black text-slate-900">
          <FaRecycle className="text-emerald-500" />
          ReuseMart
        </div>

        <div className="flex gap-8 font-semibold text-slate-700">
          <Link to="/">Home</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/sell">Sell</Link>
          <Link to="/about">About</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
