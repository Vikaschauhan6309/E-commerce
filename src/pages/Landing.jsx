import React from "react";
import { NavLink } from "react-router-dom";
import {
  Truck,
  ShieldCheck,
  RefreshCcw,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const categories = [
  {
    label: "Electronics",
    img: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&q=80",
  },
  {
    label: "Fashion",
    img: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&q=80",
  },
  {
    label: "Beauty",
    img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&q=80",
  },
  {
    label: "Home",
    img: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&q=80",
  },
];

const Landing = () => {
  return (
    <div className="bg-white min-h-screen font-sans">
      {/* Top offer strip */}
      <div className="bg-[#FF3F6C] text-white text-center text-xs sm:text-sm font-semibold tracking-wide py-2">
        FLAT 50% OFF + EXTRA 10% ON PREPAID ORDERS &nbsp;•&nbsp; USE CODE
        SHOP10
      </div>

      {/* Hero Section */}
      <section className="bg-[#FFF4F6]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20 flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="max-w-xl text-center lg:text-left">
            <span className="inline-block text-[#FF3F6C] font-bold tracking-[0.2em] text-xs uppercase mb-4">
              New Season Edit
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] text-gray-900">
              Shop Smart,
              <br />
              Live Better
            </h1>

            <p className="mt-5 text-base text-gray-500 leading-relaxed">
              Discover thousands of products at unbeatable prices.
              Electronics, Fashion, Beauty, Home Essentials and more.
            </p>

            <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-3">
              <NavLink
                to="/products"
                className="bg-[#FF3F6C] text-white px-8 py-3 rounded-md font-bold text-sm tracking-wide hover:bg-[#e6365f] transition-colors"
              >
                SHOP NOW
              </NavLink>

              <button className="border border-gray-300 text-gray-800 px-8 py-3 rounded-md font-bold text-sm tracking-wide hover:border-gray-900 transition-colors cursor-pointer">
                EXPLORE
              </button>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80"
              alt="Hero"
              className="w-[320px] sm:w-[400px] lg:w-[420px] rounded-2xl shadow-xl object-cover aspect-[3/4]"
            />
            <span className="absolute -top-3 -left-3 bg-white text-[#FF3F6C] text-xs font-extrabold px-3 py-1.5 rounded-full shadow-md border border-[#FFD9E1]">
              UP TO 70% OFF
            </span>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
            Shop by Category
          </h2>
          <button className="hidden sm:flex items-center gap-1 text-[#FF3F6C] font-semibold text-sm hover:gap-2 transition-all cursor-pointer">
            View All <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {categories.map((cat) => (
            <div
              key={cat.label}
              className="group cursor-pointer rounded-xl overflow-hidden border border-gray-100 hover:border-[#FF3F6C]/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="overflow-hidden aspect-square">
                <img
                  src={cat.img}
                  alt={cat.label}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <p className="text-center py-3 font-semibold text-sm text-gray-800 group-hover:text-[#FF3F6C] transition-colors">
                {cat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-[#FAFAFA] py-16 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid sm:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center gap-3">
            <div className="bg-white p-4 rounded-full shadow-sm text-[#FF3F6C]">
              <Truck size={24} />
            </div>
            <h3 className="text-base font-bold text-gray-900">
              Free Delivery
            </h3>
            <p className="text-gray-500 text-sm max-w-[220px]">
              Fast and secure shipping on all orders.
            </p>
          </div>

          <div className="flex flex-col items-center text-center gap-3">
            <div className="bg-white p-4 rounded-full shadow-sm text-[#FF3F6C]">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-base font-bold text-gray-900">
              Secure Payment
            </h3>
            <p className="text-gray-500 text-sm max-w-[220px]">
              100% safe and encrypted checkout.
            </p>
          </div>

          <div className="flex flex-col items-center text-center gap-3">
            <div className="bg-white p-4 rounded-full shadow-sm text-[#FF3F6C]">
              <RefreshCcw size={24} />
            </div>
            <h3 className="text-base font-bold text-gray-900">
              Easy Returns
            </h3>
            <p className="text-gray-500 text-sm max-w-[220px]">
              14-day hassle-free return policy.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-[#FF3F6C] to-[#FF6B8C] text-white py-20 text-center px-6">
        <Sparkles className="mx-auto mb-4" size={28} />
        <h2 className="text-3xl sm:text-5xl font-extrabold">
          Start Shopping Today
        </h2>

        <p className="mt-4 text-white/90 text-base">
          Join thousands of happy customers.
        </p>

        <button className="mt-8 bg-white text-[#FF3F6C] px-8 py-3 rounded-md font-bold text-sm tracking-wide hover:scale-105 transition-transform cursor-pointer">
          BROWSE PRODUCTS
        </button>
      </section>
    </div>
  );
};

export default Landing;
