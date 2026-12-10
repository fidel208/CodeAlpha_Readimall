import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { apiRequest } from "../api/client";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);
const GUEST_CART_KEY = "readimall_guest_cart";

function readGuestCart() {
  try {
    const raw = localStorage.getItem(GUEST_CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeGuestCart(items) {
  try {
    localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items));
  } catch {
    return;
  }
}

export function CartProvider({ children }) {
  const { user, loading: authLoading } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadCart = useCallback(async () => {
    if (authLoading) return;
    if (!user) {
      setItems(readGuestCart());
      return;
    }

    setLoading(true);
    try {
      const guestItems = readGuestCart();
      if (guestItems.length > 0) {
        const synced = await apiRequest("/api/cart/sync", {
          method: "POST",
          body: JSON.stringify({
            items: guestItems.map((i) => ({
              novelId: i.novelId,
              quantity: i.quantity,
            })),
          }),
        });
        localStorage.removeItem(GUEST_CART_KEY);
        setItems(synced.items || []);
      } else {
        const data = await apiRequest("/api/cart");
        setItems(data.items || []);
      }
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [user, authLoading]);

  useEffect(() => {
    loadCart();
  }, [loadCart]);

  const addToCart = async (novel, quantity = 1) => {
    if (!user) {
      const current = readGuestCart();
      const idx = current.findIndex((i) => i.novelId === novel.id);
      if (idx >= 0) {
        current[idx].quantity = Math.min(novel.stock, current[idx].quantity + quantity);
      } else {
        current.push({ novelId: novel.id, quantity: Math.min(novel.stock, quantity), novel });
      }
      writeGuestCart(current);
      setItems([...current]);
      return;
    }

    const data = await apiRequest("/api/cart", {
      method: "POST",
      body: JSON.stringify({ novelId: novel.id, quantity }),
    });
    setItems(data.items || []);
  };

  const updateQuantity = async (novelId, quantity) => {
    if (!user) {
      const current = readGuestCart();
      const next =
        quantity <= 0
          ? current.filter((i) => i.novelId !== novelId)
          : current.map((i) =>
              i.novelId === novelId
                ? { ...i, quantity: Math.min(i.novel.stock, quantity) }
                : i
            );
      writeGuestCart(next);
      setItems(next);
      return;
    }

    const data = await apiRequest(`/api/cart/${novelId}`, {
      method: "PATCH",
      body: JSON.stringify({ quantity }),
    });
    setItems(data.items || []);
  };

  const removeFromCart = async (novelId) => {
    if (!user) {
      const next = readGuestCart().filter((i) => i.novelId !== novelId);
      writeGuestCart(next);
      setItems(next);
      return;
    }

    const data = await apiRequest(`/api/cart/${novelId}`, {
      method: "DELETE",
    });
    setItems(data.items || []);
  };

  const clearCart = async () => {
    if (!user) {
      localStorage.removeItem(GUEST_CART_KEY);
      setItems([]);
      return;
    }

    await apiRequest("/api/cart", { method: "DELETE" });
    setItems([]);
  };

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = Number(
    items.reduce((sum, item) => sum + (item.novel?.price || 0) * item.quantity, 0).toFixed(2)
  );
  const shippingFee = itemCount === 0 ? 0 : subtotal >= 35 ? 0 : 4.99;
  const total = Number((subtotal + shippingFee).toFixed(2));

  return (
    <CartContext.Provider
      value={{
        items,
        loading,
        itemCount,
        subtotal,
        shippingFee,
        total,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        refreshCart: loadCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
