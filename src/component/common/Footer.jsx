import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* About Text */}
        <p className="text-gray-800 font-medium">About Recruitology</p>

        {/* Email Subscription */}
        <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
          <input
            type="email"
            placeholder="Enter Your Email..."
            className="px-4 py-2 outline-none text-gray-700 w-64"
          />
          <button className="mt-4 !bg-yellow-500 !text-white text-sm font-semibold px-4 py-2 rounded hover:!bg-yellow-600">
            Get Started
          </button>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-yellow-400"></div>

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Logo & Tagline */}
        <div className="flex flex-col items-center md:items-start">
          <img
            src="/images/panda.png"
            alt="Recruitology Logo"
            className="w-40 h-auto mb-2"
          />
          <h2 className="text-red-700 text-xl font-bold">Recruitology</h2>
          <p className="text-sm text-gray-600">Building The Better Future</p>
        </div>

        {/* Left Links */}
        <div className="flex flex-col space-y-2 text-center md:text-left">
          <a href="#" className="text-gray-700 hover:text-yellow-500">
            To help
          </a>
          <a href="#" className="text-gray-700 hover:text-yellow-500">
            Return
          </a>
          <a href="#" className="text-gray-700 hover:text-yellow-500">
            Frequent questions
          </a>
          <a href="#" className="text-gray-700 hover:text-yellow-500">
            Secure payment
          </a>
          <a href="#" className="text-gray-700 hover:text-yellow-500">
            Privacy and security
          </a>
        </div>

        {/* Right Links */}
        <div className="flex flex-col space-y-2 text-center md:text-left">
          <a href="#" className="text-gray-700 hover:text-yellow-500">
            Support
          </a>
          <a href="#" className="text-gray-700 hover:text-yellow-500">
            My account
          </a>
          <a href="#" className="text-gray-700 hover:text-yellow-500">
            Contact Us
          </a>
          <a href="#" className="text-gray-700 hover:text-yellow-500">
            Our Team
          </a>
          <a href="#" className="text-gray-700 hover:text-yellow-500">
            Recruitment Details
          </a>
          <a href="#" className="text-gray-700 hover:text-yellow-500">
            Call back
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
