import { createContext, useContext, useEffect, useState } from "react";

const StoreContext = createContext();

export function StoreProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("oude-user") || "null");
    } catch {
      return null;
    }
  });

  const [cart, setCart] = useState(() => {
    try {
      const savedUser = JSON.parse(localStorage.getItem("oude-user") || "null");
      if (!savedUser) return [];
      return JSON.parse(
        localStorage.getItem(`oude-cart-${savedUser.email}`) || "[]"
      );
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const savedUser = JSON.parse(localStorage.getItem("oude-user") || "null");
      if (!savedUser) return [];
      return JSON.parse(
        localStorage.getItem(`oude-wishlist-${savedUser.email}`) || "[]"
      );
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("oude-user", JSON.stringify(user));
      localStorage.setItem(`oude-cart-${user.email}`, JSON.stringify(cart));
      localStorage.setItem(
        `oude-wishlist-${user.email}`,
        JSON.stringify(wishlist)
      );
    } else {
      localStorage.removeItem("oude-user");
    }
  }, [user, cart, wishlist]);

  const addToCart = (product) => {
    if (!user) {
      window.location.href = "/login";
      return;
    }

    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, amount) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + amount) }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (product) => {
    if (!user) {
      window.location.href = "/login";
      return;
    }

    setWishlist((prev) =>
      prev.some((item) => item.id === product.id)
        ? prev.filter((item) => item.id !== product.id)
        : [...prev, product]
    );
  };

  const isFavorite = (id) =>
    Boolean(user) && wishlist.some((item) => item.id === id);

  const login = (email, password) => {
    const cleanEmail = email.trim().toLowerCase();
    const nameFromEmail = cleanEmail.split("@")[0] || "Guest";
    const formattedName =
      nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1);

    const savedCart = JSON.parse(
      localStorage.getItem(`oude-cart-${cleanEmail}`) || "[]"
    );
    const savedWishlist = JSON.parse(
      localStorage.getItem(`oude-wishlist-${cleanEmail}`) || "[]"
    );

    setUser({
      name: formattedName,
      email: cleanEmail,
      hasPassword: Boolean(password),
    });
    setCart(savedCart);
    setWishlist(savedWishlist);
  };

  const logout = () => {
    setUser(null);
    setCart([]);
    setWishlist([]);
  };

  const cartCount = user
    ? cart.reduce((total, item) => total + item.quantity, 0)
    : 0;

  return (
    <StoreContext.Provider
      value={{
        cart: user ? cart : [],
        wishlist: user ? wishlist : [],
        user,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isFavorite,
        login,
        logout,
        cartCount,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}