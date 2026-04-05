
import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ShopContext } from "../Context/ShopContext";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart } = useContext(ShopContext);

  
  const product = products.find(
    (item) => String(item.id) === String(id)
  );

  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-semibold text-gray-700">
          Product not found 
        </h2>
        <button
          onClick={() => navigate("/")}
          className="mt-6 bg-gray-900 text-white px-5 py-2 rounded-lg hover:bg-gray-700"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* left side image box */}
        <div className="flex justify-center items-center bg-gray-90 p-8 rounded-xl shadow-sm">
          <img
            src={product.image}
            alt={product.title}
            className="w-170 h-90 object-contain"
          />
        </div>

        {/* left side image box */}
        <div className="space-y-10">
          <h1 className="text-3xl font-bold text-gray-900">
            {product.title}
          </h1>
          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            {product.description
              ? product.description
              : "No description available for this product."}
          </p>

          <div className="flex items-center gap-4">
            <span className="text-2xl font-semibold text-gray-900">
              ${Number(product.price).toFixed(2)}
            </span>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={() => addToCart(product, product.id)}
              className="bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition"
            >
              Add To Cart
            </button>
            <button
              onClick={() => navigate("/cart")}
              className="border border-gray-900 text-gray-900 px-6 py-3 rounded-lg hover:bg-gray-100 transition"
            >
              Go To Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
