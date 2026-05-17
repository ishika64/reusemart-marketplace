import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white mt-24">
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-4 gap-12">
        <div>
          <h2 className="text-3xl font-black text-emerald-400 mb-5">
            ReuseMart
          </h2>

          <p className="text-slate-400 leading-relaxed">
            Premium marketplace for buying and selling second-hand products.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-5">Marketplace</h3>

          <div className="space-y-3 text-slate-400 flex flex-col">
            <Link to="/categories">Electronics</Link>
            <Link to="/categories">Gaming</Link>
            <Link to="/categories">Fashion</Link>
            <Link to="/categories">Mobiles</Link>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-5">Company</h3>

          <div className="space-y-3 text-slate-400 flex flex-col">
            <Link to="/about">About Us</Link>
            <Link to="/about">Privacy Policy</Link>
            <Link to="/about">Terms & Conditions</Link>
            <Link to="/about">Careers</Link>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-5">Follow Us</h3>

          <div className="flex gap-5 text-2xl text-slate-400">
            <FaFacebook />
            <FaInstagram />
            <FaTwitter />
            <FaLinkedin />
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 text-center py-6 text-slate-500">
        © 2026 ReuseMart. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
