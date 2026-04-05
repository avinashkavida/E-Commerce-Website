import React, { createContext, useState, useEffect } from "react";
import { productsData } from "../data";
import toast from "react-hot-toast"; // ✅ import toast

export const ShopContext = createContext();

const ShopContextProvider = ({ children }) => {
  const [products, setProducts] = useState(productsData);
  const [cart, setCart] = useState([]);
  const [quantity, setQuantity] = useState(0);
  const [total, setTotal] = useState(0);

  
  useEffect(() => {
    const totalAmount = cart.reduce((accumulator, currentItem) => {
      const priceAsNumber =
        typeof currentItem.price === "string"
          ? parseFloat(currentItem.price.replace("$", ""))
          : parseFloat(currentItem.price);
      if (isNaN(priceAsNumber)) return accumulator;
      return accumulator + priceAsNumber * currentItem.amount;
    }, 0);
    setTotal(totalAmount);
  }, [cart]);

  
  useEffect(() => {
    const totalItems = cart.reduce(
      (accumulator, currentItem) => accumulator + currentItem.amount,
      0
    );
    setQuantity(totalItems);
  }, [cart]);

  // Add to cart
  const addToCart = (product, id) => {
    const newItem = { ...product, amount: 1 };
    const itemInCart = cart.find((item) => item.id === id);

    if (itemInCart) {
      const newCart = cart.map((item) =>
        item.id === id ? { ...item, amount: item.amount + 1 } : item
      );
      setCart(newCart);
    } else {
      setCart([...cart, newItem]);
    }

    toast.success("Product added to cart!");
  };

  // Remove from cart
  const removeFromCart = (id) => {
    const newCart = cart.filter((item) => item.id !== id);
    setCart(newCart);
    toast.success("Product removed from cart!");
  };

  // Increase quantity
  const increaseQuantity = (id) => {
    const newCart = cart.map((item) =>
      item.id === id ? { ...item, amount: item.amount + 1 } : item
    );
    setCart(newCart);
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    const cartItem = cart.find((item) => item.id === id);
    if (cartItem.amount === 1) {
      removeFromCart(id);
    } else {
      const newCart = cart.map((item) =>
        item.id === id ? { ...item, amount: item.amount - 1 } : item
      );
      setCart(newCart);
    }
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        cart,
        quantity,
        total,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
