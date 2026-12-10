import React, { useState } from 'react';
import OvensLogo from './OvensLogo';

export default function Navbar({ onOrderClick, onReserveClick, onMenuClick, onLocalClick, onPromotionsClick, onHomeClick, cartCount }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-container">
        <a href="#inicio" className="navbar-logo-link" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); onHomeClick?.(); }}>
          <OvensLogo size="normal" />
        </a>

        <nav className={`navbar-links ${mobileMenuOpen ? 'open' : ''}`}>
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onMenuClick?.();
            }}
          >
            Menú
          </a>
          <a
            href="#promociones"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onPromotionsClick?.();
            }}
          >
            Promociones
          </a>
          <a href="#local" onClick={() => { setMobileMenuOpen(false); onLocalClick?.(); }}>
            El local
          </a>
          <a
            href="#reservar"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onReserveClick?.();
            }}
          >
            Solicitar domicilio
          </a>

          <button
            type="button"
            className="btn-primary-red mobile-only-cta"
            onClick={() => {
              setMobileMenuOpen(false);
              onOrderClick?.();
            }}
          >
            <span>Mi Pedido</span>
            {cartCount > 0 && (
              <span className="cart-badge">{cartCount}</span>
            )}
            <span aria-hidden="true">↗</span>
          </button>
        </nav>

        <div className="navbar-right">
          <button
            type="button"
            className="btn-primary-red desktop-cta"
            onClick={onOrderClick}
          >
            <span>Mi Pedido</span>
            {cartCount > 0 && (
              <span className="cart-badge">{cartCount}</span>
            )}
            <span aria-hidden="true">↗</span>
          </button>

          <button
            type="button"
            className="hamburger-btn"
            aria-label="Abrir menú"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
