// Taux de taxe de démonstration : à remplacer par la TVA applicable.
const TAX_RATE = 0.1;

/** Ajoute à chaque produit sa quantité et calcule les totaux du panier. */
export function buildCart(catalogue, counts) {
  const products = catalogue.map(p => {
    const count = counts[p.id] ?? 0;
    return { ...p, count, inCart: count > 0, total: p.price * count };
  });
  const cart = products.filter(p => p.inCart);
  const cartSubTotal = cart.reduce((sum, p) => sum + p.total, 0);
  const cartTax = Math.round(cartSubTotal * TAX_RATE * 100) / 100;
  return { products, cart, cartSubTotal, cartTax, cartTotal: cartSubTotal + cartTax };
}
