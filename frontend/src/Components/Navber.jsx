import React, { useState, useEffect, useContext } from "react";
import { BiCart, BiUser } from "react-icons/bi";
import { ShopContext } from "../Context/ShopContext";
import { Link, useNavigate } from "react-router-dom";

const Navber = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { quantity } = useContext(ShopContext);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-md py-4"
          : "bg-transparent py-6"
      } px-6 md:px-16 flex justify-between items-center`}
    >
      {/* ✅ Logo */}
      <Link to="/" className="text-2xl font-bold tracking-wide text-gray-900">
        Hummy Couture
      </Link>

      {/* ✅ Navigation Links */}
      <nav>
        <ul className="flex space-x-6 text-base md:text-lg font-semibold uppercase">
          <li>
            <Link
              to="/"
              className="hover:text-gray-500 transition"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/shop"
              className="hover:text-gray-500 transition"
            >
              Shop
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className="hover:text-gray-500 transition"
            >
              Contact
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className="hover:text-gray-500 transition"
            >
              About
            </Link>
          </li>
        </ul>
      </nav>

      {/* ✅ Icons */}
      <div className="flex items-center space-x-6">
        {/* Cart Icon */}
        <div
          className="relative cursor-pointer hover:text-gray-500 transition"
          onClick={() => navigate("/cart")}
        >
          <BiCart size={24} />
          {quantity > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {quantity}
            </span>
          )}
        </div>

        {/* User Icon */}
        <div className="cursor-pointer hover:text-gray-500 transition">
          <BiUser size={24} />
        </div>
      </div>
    </header>
  );
};

export default Navber;
