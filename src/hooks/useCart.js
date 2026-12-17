import { useCallback, useEffect, useRef, useState } from 'react';

const CART_STORAGE_KEY = 'cart';

function getInitialCart() {
  const raw = localStorage.getItem(CART_STORAGE_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const seen = new Set();
    return parsed.filter((item) => {
      if (!item?._id || seen.has(item._id)) return false;
      seen.add(item._id);
      return true;
    });
  } catch {
    return [];
  }
}

export function formatPrice(value) {
  const num = Number(value) || 0;
  return Number.isInteger(num) ? String(num) : num.toFixed(2);
}

export function useCart() {
  const [cartItems, setCartItems] = useState(getInitialCart);
  const [justAddedId, setJustAddedId] = useState(null);
  const [cartPulse, setCartPulse] = useState(false);

  const buttonTimerRef = useRef(null);
  const pulseTimerRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    return () => {
      if (buttonTimerRef.current) clearTimeout(buttonTimerRef.current);
      if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
    };
  }, []);

  const addToCart = useCallback((product) => {
    if (!product?._id) return;

    setCartItems((prev) => {
      const alreadyExists = prev.some((item) => item._id === product._id);
      if (alreadyExists) {
        return prev;
      }

      return [
        ...prev,
        {
          _id: product._id,
          name: product.name,
          price: Number(product.price) || 0,
          condition: product.condition,
          image: product.image,
        },
      ];
    });

    setJustAddedId(product._id);
    if (buttonTimerRef.current) clearTimeout(buttonTimerRef.current);
    buttonTimerRef.current = setTimeout(() => {
      setJustAddedId(null);
    }, 900);

    setCartPulse(true);
    if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
    pulseTimerRef.current = setTimeout(() => {
      setCartPulse(false);
    }, 500);
  }, []);

  const removeFromCart = useCallback((id) => {
    setCartItems((prev) => prev.filter((item) => item._id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const totalItems = cartItems.length;
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + (Number(item.price) || 0),
    0
  );

  return {
    cartItems,
    totalItems,
    totalPrice,
    justAddedId,
    cartPulse,
    addToCart,
    removeFromCart,
    clearCart,
  };
}
