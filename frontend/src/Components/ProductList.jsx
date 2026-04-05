
import React, { useContext, useState } from "react";
import { ShopContext } from "../Context/ShopContext";
import { categoryItem } from "../data";
import { Link } from "react-router-dom";

const ProductList = () => {
  const { products, addToCart } = useContext(ShopContext);
  const [category, setCategory] = useState("all");


  const filteredProducts =
    category === "all"
      ? products
      : products.filter(
          (product) =>
            product.category &&
            product.category.toLowerCase() === category.toLowerCase()
        );

  return (
    <div className="px-4 py-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold">Shop By Category</h1>
      </div>

      {/* Category section */}
      <div className="mb-10 py-4">
        <ul className="flex flex-wrap justify-center gap-8">
          {categoryItem.map((item, index) => {
            const isActive = category === item.category_title.toLowerCase();
            return (
              <li
                key={index}
                className="cursor-pointer"
                onClick={() =>
                  setCategory((prev) =>
                    prev === item.category_title.toLowerCase()
                      ? "all"
                      : item.category_title.toLowerCase()
                  )
                }
              >
                <div
                  className={`relative h-24 w-24 sm:h-28 sm:w-28 rounded-full overflow-hidden border-2 transition-all duration-300 ${
                    isActive
                      ? "border-gray-800 scale-105"
                      : "hover:border-gray-800 hover:scale-105"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.category_title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-end justify-center">
                    <span
                      className={`mb-2 px-3 py-1 rounded-full text-xs font-semibold text-white backdrop-blur-sm ${
                        isActive
                          ? "bg-gray-800 bg-opacity-100"
                          : "bg-gray-800 bg-opacity-60"
                      }`}
                    >
                      {item.category_title}
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Product list */}
      <h2 className="text-2xl sm:text-3xl font-semibold mb-6 text-center">
        Our Collections
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div
              key={product.id}
              className="border rounded-xl shadow-md p-4 flex flex-col items-center bg-white hover:shadow-lg transition-shadow duration-300"
            >
              
              <Link
                to={`/product/${product.id}`}
                className="w-full flex justify-center"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-50 h-50 object-contain bg-white rounded-md mb-3 p-2 hover:scale-105 transition-transform duration-300"
                />
              </Link>

              {/* Product info */}
              <div className="text-center">
                <Link
                  to={`/product/${product.id}`}
                  className="font-semibold text-base hover:underline"
                >
                  {product.title}
                </Link>
                <p className="text-gray-600 mt-1 text-sm">
                  ${Number(product.price).toFixed(2)}
                </p>
              </div>

              {/* Add To Cart button */}
              <button
                onClick={() => addToCart(product, product.id)}
                className="mt-3 bg-gray-900 text-white px-5 py-2 rounded-2xl text-sm hover:bg-gray-700 transition"
              >
                Add To Cart
              </button>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No products found in this category.
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductList;
