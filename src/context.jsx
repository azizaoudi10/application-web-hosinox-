import React, { createContext, useState } from 'react';
import { storeProducts } from './data';
import { buildCart } from './cart';

const ProductContext = createContext();

export function ProductProvider({ children }) {
  const [counts, setCounts] = useState({});
  const [modalId, setModalId] = useState(null);
  const state = buildCart(storeProducts, counts);
  const change = delta => id => setCounts(c => ({ ...c, [id]: Math.max(0, (c[id] ?? 0) + delta) }));

  const value = {
    ...state,
    modalProduct: state.products.find(p => p.id === modalId),
    addToCart: change(1),
    increment: change(1),
    decrement: change(-1),
    removeItem: id => setCounts(c => ({ ...c, [id]: 0 })),
    clearCart: () => setCounts({}),
    openModal: setModalId,
    closeModal: () => setModalId(null),
  };
  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
}

export const ProductConsumer = ProductContext.Consumer;
