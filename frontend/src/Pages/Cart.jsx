import React, { useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
import { FiTrash2 } from "react-icons/fi";
import { IoMdAdd, IoMdRemove } from "react-icons/io";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const {
    cart,
    quantity,
    total,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useContext(ShopContext);

  const navigate = useNavigate();

  
  const shipping = cart.length > 0 ? 20 : 0;
  const grandTotal = Number(total || 0) + shipping;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/*lift side*/}
        <div className="lg:col-span-8">
          {/* header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold">Shopping Cart</h1>
              <p className="text-sm text-gray-600">Items: ({quantity})</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={clearCart}
                className="flex items-center gap-2 px-3 py-2 bg-red-50 text-red-600 rounded hover:bg-red-100 transition"
                type="button"
              >
                <FiTrash2 /> Clear Cart
              </button>
            </div>
          </div>

          {/* table header */}
          <div className="hidden md:grid grid-cols-12 gap-4 py-3 border-b font-semibold text-sm text-gray-700">
            <div className="col-span-6">Product</div>
            <div className="col-span-2 text-center">Quantity</div>
            <div className="col-span-2 text-center">Price</div>
            <div className="col-span-2 text-right">Total</div>
          </div>

          {/* items */}
          <div className="space-y-4 mt-4">
            {cart.length > 0 ? (
              cart.map((item) => {
                const { id, image, title, price, amount } = item;
                const priceNum =
                  typeof price === "string"
                    ? parseFloat(price.replace("$", ""))
                    : Number(price || 0);
                const totalPerItem = (priceNum * amount).toFixed(2);

                return (
                  <div
                    key={id}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center border rounded p-4"
                  >
                    {/* product info */}
                    <div className="md:col-span-6 flex items-center gap-4">
                      <img
                        src={image}
                        alt={title}
                        className="w-20 h-20 object-cover rounded"
                      />
                      <div>
                        <h3 className="font-semibold">{title}</h3>
                        <div className="mt-2 md:hidden text-sm text-gray-600">
                          Price: ${priceNum.toFixed(2)}
                        </div>
                        <button
                          onClick={() => removeFromCart(id)}
                          className="mt-2 text-sm text-red-500 hover:underline flex items-center gap-2"
                          type="button"
                        >
                          <FiTrash2 /> Remove
                        </button>
                      </div>
                    </div>

                    {/* quantity controls */}
                    <div className="md:col-span-2 flex items-center justify-center gap-2">
                      <button
                        onClick={() => decreaseQuantity(id)}
                        className="p-2 border rounded hover:bg-gray-100"
                        type="button"
                        aria-label={`Decrease quantity of ${title}`}
                      >
                        <IoMdRemove />
                      </button>
                      <span className="px-3">{amount}</span>
                      <button
                        onClick={() => increaseQuantity(id)}
                        className="p-2 border rounded hover:bg-gray-100"
                        type="button"
                        aria-label={`Increase quantity of ${title}`}
                      >
                        <IoMdAdd />
                      </button>
                    </div>

                    {/* price */}
                    <div className="md:col-span-2 text-center hidden md:block">
                      ${priceNum.toFixed(2)}
                    </div>

                    {/* total per item */}
                    <div className="md:col-span-2 text-right font-semibold">
                      ${totalPerItem}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-10 text-gray-600">
                Your cart is empty 
              </div>
            )}
          </div>
        </div>

        {/* right side*/}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 space-y-4">
            <div className="border rounded-lg p-6 bg-white shadow-sm">
              <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

              <div className="flex justify-between text-gray-700 mb-2">
                <span>Subtotal</span>
                <span className="font-medium">${Number(total || 0).toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-gray-700 mb-2">
                <span>Shipping</span>
                <span className="font-medium">${shipping.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-gray-900 font-semibold text-lg mt-4">
                <span>Total</span>
                <span>${Number(grandTotal).toFixed(2)}</span>
              </div>

              <button
                onClick={() => navigate("/checkout")}
                className="w-full mt-6 bg-gray-900 text-white py-2 rounded hover:bg-gray-800 transition"
                type="button"
              >
                Proceed to Checkout
              </button>

              <button
                onClick={() => navigate("/products")}
                className="w-full mt-3 border border-gray-300 text-gray-700 py-2 rounded hover:bg-gray-50 transition"
                type="button"
              >
                Continue Shopping
              </button>
            </div>

           
            <div className="border rounded-lg p-6 bg-gray-50 text-gray-700">
              <h3 className="font-semibold mb-2">Need help?</h3>
              <p className="text-sm">
                Contact support or check our returns policy. Free shipping on orders over $200.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
