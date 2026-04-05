import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6 mt-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* Logo & About */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">
            Hummy Couture
          </h2>
          <p className="text-sm leading-relaxed text-gray-400">
            Discover the latest trends in fashion and lifestyle.  
            Quality products at affordable prices — made for you.
          </p>
        </div>

        
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                to="/"
                className="hover:text-white transition"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/shop"
                className="hover:text-white transition"
              >
                Shop
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="hover:text-white transition"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="hover:text-white transition"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Customer Service
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                to="/returns"
                className="hover:text-white transition"
              >
                Returns & Refunds
              </Link>
            </li>
            <li>
              <Link
                to="/shipping"
                className="hover:text-white transition"
              >
                Shipping Info
              </Link>
            </li>
            <li>
              <Link
                to="/faq"
                className="hover:text-white transition"
              >
                FAQs
              </Link>
            </li>
            <li>
              <Link
                to="/privacy"
                className="hover:text-white transition"
              >
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Follow Us
          </h3>
          <div className="flex space-x-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="bg-gray-800 p-2 rounded-full hover:bg-gray-700 transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="bg-gray-800 p-2 rounded-full hover:bg-gray-700 transition"
            >
              <FaInstagram />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="bg-gray-800 p-2 rounded-full hover:bg-gray-700 transition"
            >
              <FaTwitter />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="bg-gray-800 p-2 rounded-full hover:bg-gray-700 transition"
            >
              <FaLinkedinIn />
            </a>
          </div>

          <p className="text-sm text-gray-400 mt-4">
            support@hummycouture.com
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Hummy Couture. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
 