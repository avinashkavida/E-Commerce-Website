import React from "react";
import Navber from "./Components/Navber";
import Footer from "./Components/Footer";
import Homepage from "./Pages/Homepage";
import Cart from "./Pages/Cart";
import ProductDetails from "./Pages/ProductDetails";
import ProductList from "./Components/ProductList";
import { Route, Routes } from "react-router-dom";

//About & Contact
const About = () => (
  <div className="text-center py-20">
    <h1 className="text-3xl font-bold mb-4">About Us</h1>
    <p className="text-gray-600 max-w-2xl mx-auto">
      Welcome to Hummy Couture — your destination for style and elegance.  
      We bring you the best trends at affordable prices.
    </p>
  </div>
);

const Contact = () => (
  <div className="text-center py-20">
    <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
    <p className="text-gray-600">
      Need help? Email us at{" "}
      <span className="font-semibold text-gray-900">
        support@hummycouture.com
      </span>
    </p>
  </div>
);

const App = () => {
  return (
    <div className="pt-24 bg-gray-50 min-h-screen flex flex-col">
      {/*Navbar */}
      <Navber />

      {/* Routes */}
      <main className="grow">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/shop" element={<ProductList />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/product/:id" element={<ProductDetails />} />
        </Routes>
      </main>

      {/*Footer */}
      <Footer />
    </div>
  );
};

export default App;
