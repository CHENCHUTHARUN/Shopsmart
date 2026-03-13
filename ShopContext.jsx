import { createContext, useState } from "react";

export const ShopContext = createContext();

export const ShopProvider = ({ children }) => {

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const totalPrice = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <ShopContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      totalPrice
    }}>
      {children}
    </ShopContext.Provider>
  );
};