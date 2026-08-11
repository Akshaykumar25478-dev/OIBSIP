import { createContext, useState } from "react";

export const CartContext = createContext();

function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

const addToCart = (pizza) => {
  setCartItems((prev) => {
    const existing = prev.find((item) => item._id === pizza._id);

    if (existing) {
      return prev.map((item) =>
        item._id === pizza._id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [...prev, { ...pizza, quantity: 1 }];
  });
};

const removeFromCart = (pizzaId) => {
  setCartItems((prev) =>
    prev
      .map((item) =>
        item._id === pizzaId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0)
  );
};

const increaseQuantity = (pizzaId) => {
  setCartItems((prev) =>
    prev.map((item) =>
      item._id === pizzaId
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )
  );
};

const decreaseQuantity = (pizzaId) => {
  removeFromCart(pizzaId);
};

  return (
    <CartContext.Provider
  value={{
  cartItems,
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
}}
>
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;