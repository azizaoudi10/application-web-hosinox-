import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCart } from './cart.js';

const catalogue = [{ id: 1, price: 10 }, { id: 2, price: 16 }];

test('panier vide', () => {
  const { cart, cartTotal } = buildCart(catalogue, {});
  assert.equal(cart.length, 0);
  assert.equal(cartTotal, 0);
});

test('totaux, et quantité zéro ignorée', () => {
  const r = buildCart(catalogue, { 1: 3, 2: 0 });
  assert.deepEqual(r.cart.map(p => p.id), [1]);
  assert.equal(r.cartSubTotal, 30);
  assert.equal(r.cartTax, 3);
  assert.equal(r.cartTotal, 33);
});
