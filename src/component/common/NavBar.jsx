import React from "react";
import { FiSearch, FiHeart, FiShoppingBag } from "react-icons/fi";

const NavBar = () => {
  return (
    <header className="w-full bg-white fixed top-0 left-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between py-3">
        {/* Logo + Company Name */}
        <div className="flex items-center gap-2">
          <img
            src="/images/panda.png"
            alt="Company Logo"
            className="h-10 w-auto object-contain"
          />
          <span className="text-2xl font-bold text-[#2563EB]">
            Recruitology
          </span>
        </div>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="/" className="text-black font-semibold hover:text-[#2563EB]">
            Home
          </a>
          <a
            href="/about"
            className="text-black font-semibold hover:text-[#2563EB]"
          >
            About Us
          </a>
          <a
            href="/career"
            className="text-black font-semibold hover:text-[#2563EB]"
          >
            Career
          </a>
          <a
            href="/support"
            className="text-black font-semibold hover:text-[#2563EB]"
          >
            Support
          </a>
        </nav>

        {/* Icons + Sign Up */}
        <div className="flex items-center gap-5">
          <FiSearch className="w-5 h-5 text-black cursor-pointer hover:text-[#2563EB]" />
          <FiHeart className="w-5 h-5 text-black cursor-pointer hover:text-[#2563EB]" />
          <FiShoppingBag className="w-5 h-5 text-black cursor-pointer hover:text-[#2563EB]" />
          <a
            href="/signup"
            className="ml-2 px-5 py-2 rounded-md bg-[#FFB800] text-white font-bold hover:bg-[#e0a600] transition"
          >
            Sign up
          </a>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
