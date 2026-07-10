import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Pencil,
  Package,
  Heart,
  ShieldCheck,
  Gift,
  Wallet,
  ChevronRight,
} from "lucide-react";

const Profile = () => {
  return (
    <div className="min-h-screen bg-[#FAFAFA] flex justify-center items-center p-6 font-sans">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        {/* Cover */}
        <div className="h-24 bg-gradient-to-r from-[#FF3F6C] to-[#FF6B8C] relative">
          <span className="absolute top-3 right-3 flex items-center gap-1 bg-white text-[#FF3F6C] text-[11px] font-extrabold px-2.5 py-1 rounded-full shadow-sm">
            <Gift size={12} />
            INSIDER GOLD
          </span>
        </div>

        {/* Profile Image */}
        <div className="flex justify-center -mt-12">
          <div className="relative">
            <img
              src="https://rezolve.com/wp-content/uploads/2025/08/case-study-myntra-sm.webp"
              alt="Profile"
              className="w-24 h-24 rounded-full border-4 border-white object-cover shadow-md"
            />
            <span className="absolute bottom-0.5 right-0.5 bg-emerald-500 border-2 border-white w-5 h-5 rounded-full flex items-center justify-center">
              <ShieldCheck size={11} className="text-white" />
            </span>
          </div>
        </div>

        {/* User Info */}
        <div className="text-center px-6 pt-3 pb-6">
          <h1 className="text-xl font-extrabold text-gray-900">Vikas</h1>
          <p className="text-gray-400 text-sm mt-0.5">Frontend Developer</p>

          {/* Stats */}
          <div className="mt-5 grid grid-cols-3 divide-x divide-gray-100 border border-gray-100 rounded-xl overflow-hidden">
            <div className="py-3">
              <p className="text-lg font-extrabold text-gray-900">24</p>
              <p className="text-[11px] uppercase tracking-wide text-gray-400 font-semibold">
                Orders
              </p>
            </div>
            <div className="py-3">
              <p className="text-lg font-extrabold text-gray-900">12</p>
              <p className="text-[11px] uppercase tracking-wide text-gray-400 font-semibold">
                Wishlist
              </p>
            </div>
            <div className="py-3">
              <p className="text-lg font-extrabold text-[#FF3F6C]">₹48k</p>
              <p className="text-[11px] uppercase tracking-wide text-gray-400 font-semibold">
                Spent
              </p>
            </div>
          </div>

          {/* Rewards strip */}
          <div className="mt-4 flex items-center justify-between bg-[#FFF4F6] border border-[#FFD9E1] rounded-xl px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="bg-white p-2 rounded-lg text-[#FF3F6C] shadow-sm">
                <Wallet size={16} />
              </div>
              <div className="text-left">
                <p className="text-xs text-gray-400">Myntra Credits</p>
                <p className="text-sm font-bold text-gray-900">₹350 available</p>
              </div>
            </div>
            <ChevronRight size={16} className="text-[#FF3F6C]" />
          </div>

          {/* Contact Details */}
          <div className="mt-5 space-y-2.5 text-left">
            <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl">
              <span className="bg-white p-2 rounded-lg shadow-sm text-[#FF3F6C]">
                <Mail size={16} />
              </span>
              <div>
                <p className="text-xs text-gray-400">Email</p>
                <p className="text-sm font-medium text-gray-700">
                  vikas@example.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl">
              <span className="bg-white p-2 rounded-lg shadow-sm text-[#FF3F6C]">
                <Phone size={16} />
              </span>
              <div>
                <p className="text-xs text-gray-400">Phone</p>
                <p className="text-sm font-medium text-gray-700">
                  +91 9876543210
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl">
              <span className="bg-white p-2 rounded-lg shadow-sm text-[#FF3F6C]">
                <MapPin size={16} />
              </span>
              <div>
                <p className="text-xs text-gray-400">Address</p>
                <p className="text-sm font-medium text-gray-700">
                  Delhi, India
                </p>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-6 flex gap-3">
            <button className="flex-1 flex items-center justify-center gap-2 bg-[#FF3F6C] hover:bg-[#e6365f] text-white py-2.5 rounded-lg font-bold text-xs tracking-wide uppercase transition-colors cursor-pointer">
              <Pencil size={14} />
              Edit Profile
            </button>

            <button className="flex-1 flex items-center justify-center gap-2 bg-white border border-gray-300 hover:border-gray-900 text-gray-800 py-2.5 rounded-lg font-bold text-xs tracking-wide uppercase transition-colors cursor-pointer">
              <Package size={14} />
              My Orders
            </button>
          </div>

          <button className="mt-3 w-full flex items-center justify-center gap-2 text-gray-500 hover:text-[#FF3F6C] text-sm font-medium py-2 transition-colors cursor-pointer">
            <Heart size={14} />
            View Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;