import React from 'react';
import { Link } from 'react-router-dom';
import { ButtonContainer } from './Button';
import { ProductConsumer } from '../context';
import { ThemeConsumer } from './context/ThemeContexts';

export default function ProductList() {
  return (
    <ThemeConsumer>
      {({ theme }) => (
        <div className="container py-5">
          <h1 className={`text-center text-title mb-4 ${theme ? 'text-light' : 'text-blue'}`}>our products</h1>
          <div className="row">
            <ProductConsumer>
              {({ products, addToCart, openModal }) => products.map(({ id, title, img, price, inCart }) => (
                <div key={id} className="col-sm-6 col-lg-3 my-3">
                  <div className={`card h-100 ${theme ? 'cardbg text-light' : ''}`}>
                    <Link to={`/details/${id}`}><img src={img} alt={title} className="card-img-top p-4" /></Link>
                    <div className="card-body d-flex flex-column">
                      <p className="mb-1">{title}</p>
                      <p>$ {price}</p>
                      <ButtonContainer
                        $cart
                        type="button"
                        className="mt-auto"
                        disabled={inCart}
                        onClick={() => { addToCart(id); openModal(id); }}>
                        {inCart ? 'in cart' : 'add to cart'}
                      </ButtonContainer>
                    </div>
                  </div>
                </div>
              ))}
            </ProductConsumer>
          </div>
        </div>
      )}
    </ThemeConsumer>
  );
}
