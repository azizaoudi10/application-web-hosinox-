import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ButtonContainer } from './Button';
import { ProductConsumer } from '../context';

function ModalDialog({ product, onClose }) {
  const ref = useRef(null);
  useEffect(() => { ref.current.showModal(); }, []);
  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="modal-title" className="border-0 rounded p-4 text-center text-capitalize">
      <h5 id="modal-title">item added to the cart</h5>
      <img src={product.img} className="img-fluid" style={{ maxHeight: '10rem' }} alt="" />
      <h5>{product.title}</h5>
      <p className="text-muted">price : $ {product.price}</p>
      <ButtonContainer type="button" onClick={onClose}>continue shopping</ButtonContainer>
      <ButtonContainer $cart as={Link} to="/cart" onClick={onClose}>go to cart</ButtonContainer>
    </dialog>
  );
}

export default function Modal() {
  return (
    <ProductConsumer>
      {({ modalProduct, closeModal }) => modalProduct && <ModalDialog product={modalProduct} onClose={closeModal} />}
    </ProductConsumer>
  );
}
