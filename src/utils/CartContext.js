import { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "twiggy-cart";
const EMPTY = { restaurant: null, items: [] };

const readSavedCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved?.items) ? saved : EMPTY;
  } catch {
    return EMPTY;
  }
};

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(readSavedCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Storage can be unavailable; the cart then lasts until reload.
    }
  }, [cart]);

  // Like Swiggy, a cart holds dishes from one restaurant at a time.
  const add = (dish, restaurant) => {
    const other = cart.restaurant && cart.restaurant.id !== restaurant.id;
    if (
      other &&
      !window.confirm(
        `Your cart has dishes from ${cart.restaurant.name}. Start a new cart?`
      )
    ) {
      return;
    }
    setCart((prev) => {
      const items = prev.restaurant?.id === restaurant.id ? prev.items : [];
      const exists = items.some((item) => item.id === dish.id);
      return {
        restaurant: {
          id: restaurant.id,
          name: restaurant.name,
          area: restaurant.area,
        },
        items: exists
          ? items.map((item) =>
              item.id === dish.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          : [...items, { ...dish, quantity: 1 }],
      };
    });
  };

  const remove = (dishId) => {
    setCart((prev) => {
      const items = prev.items
        .map((item) =>
          item.id === dishId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0);
      return items.length ? { ...prev, items } : EMPTY;
    });
  };

  const clear = () => setCart(EMPTY);

  const count = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{ ...cart, count, total, add, remove, clear }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
