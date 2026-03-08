import React, { createContext, useReducer, useEffect } from 'react';

export const WishlistContext = createContext();

const initialState = {
  items: [],
};

const wishlistReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_WISHLIST':
      const exists = state.items.find((i) => i.id === action.payload.id);
      if (exists) return state;
      return {
        ...state,
        items: [...state.items, action.payload],
      };

    case 'REMOVE_FROM_WISHLIST':
      return {
        ...state,
        items: state.items.filter((i) => i.id !== action.payload),
      };

    case 'LOAD_WISHLIST':
      return action.payload;

    default:
      return state;
  }
};

export const WishlistProvider = ({ children }) => {
  const [state, dispatch] = useReducer(wishlistReducer, initialState);

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const savedWishlist = localStorage.getItem('wishlist');
    if (savedWishlist) {
      dispatch({ type: 'LOAD_WISHLIST', payload: JSON.parse(savedWishlist) });
    }
  }, []);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(state));
  }, [state]);

  const value = {
    wishlist: state,
    addToWishlist: (product) =>
      dispatch({ type: 'ADD_TO_WISHLIST', payload: product }),
    removeFromWishlist: (id) =>
      dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: id }),
    isInWishlist: (id) => state.items.some((i) => i.id === id),
  };

  return (
    <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
  );
};
