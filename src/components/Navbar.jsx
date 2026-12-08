import React from 'react';
import { Link } from 'react-router-dom';
import { ButtonContainer } from './Button';
import { ProductConsumer } from '../context';
import { ThemeConsumer } from './context/ThemeContexts';

export default function Navbar() {
  return (
    <ThemeConsumer>
      {({ theme, toggleTheme }) => (
        <nav className={`navbar ${theme ? 'navbar-dark bg-slate-800' : 'navbar-light bg-light'}`}>
          <Link to="/" className="navbar-brand text-title">Hosinox</Link>
          <div>
            <ButtonContainer type="button" aria-pressed={theme} onClick={toggleTheme}>dark mode</ButtonContainer>
            <ProductConsumer>
              {({ cart }) => (
                <ButtonContainer as={Link} to="/cart">
                  my cart ({cart.reduce((n, p) => n + p.count, 0)})
                </ButtonContainer>
              )}
            </ProductConsumer>
          </div>
        </nav>
      )}
    </ThemeConsumer>
  );
}
