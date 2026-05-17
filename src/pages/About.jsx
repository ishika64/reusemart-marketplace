const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
        <div>
          <h1 className="text-6xl font-black text-slate-900 mb-8">
            About ReuseMart
          </h1>

          <p className="text-xl text-slate-600 leading-relaxed">
            ReuseMart is a trusted second-hand marketplace connecting buyers and
            sellers worldwide.
          </p>
        </div>

        <img
          src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop"
          className="rounded-[2rem] shadow-2xl h-[450px] object-cover w-full"
        />
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-20">
        <div className="bg-white rounded-[2rem] p-10 shadow-xl text-center">
          <h2 className="text-5xl font-black text-emerald-500 mb-4">50K+</h2>
          <p className="text-slate-600 text-lg">Active Buyers</p>
        </div>

        <div className="bg-white rounded-[2rem] p-10 shadow-xl text-center">
          <h2 className="text-5xl font-black text-emerald-500 mb-4">12K+</h2>
          <p className="text-slate-600 text-lg">Products Sold</p>
        </div>

        <div className="bg-white rounded-[2rem] p-10 shadow-xl text-center">
          <h2 className="text-5xl font-black text-emerald-500 mb-4">4.9★</h2>
          <p className="text-slate-600 text-lg">Customer Rating</p>
        </div>
      </div>
    </div>
  );
};

export default About;
