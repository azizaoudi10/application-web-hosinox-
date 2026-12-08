import React from 'react';
import { ProductConsumer } from '../../context';
import { ThemeConsumer } from '../context/ThemeContexts';
import CartItem from './CartItem';
import CartTotals from './CartTotals';
import EmptyCart from './EmptyCart';

export default function Cart() {
  return (
    <ProductConsumer>
      {value => value.cart.length === 0 ? <EmptyCart /> : (
        <ThemeConsumer>
          {({ theme }) => (
            <div className="container py-5">
              <h1 className={`text-center text-title mb-4 ${theme ? 'text-light' : 'text-blue'}`}>your cart</h1>
              {value.cart.map(item => <CartItem key={item.id} item={item} value={value} />)}
              <CartTotals value={value} />
            </div>
          )}
        </ThemeConsumer>
      )}
    </ProductConsumer>
  );
}
