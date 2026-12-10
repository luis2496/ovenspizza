import React from 'react';

export default function Hero({ onMenuClick, onOrderClick, onReserveClick }) {
  return (
    <section className="hero-split" id="inicio">
      <div className="hero-left">
        <div className="hero-left-inner">
          <div className="hero-eyebrow">
            <span className="eyebrow-line" />
            <span>BIENVENIDOS A OVEN&apos;S PIZZA</span>
          </div>

          <h1 className="hero-heading">
            <span className="text-white">La buena pizza</span>
            <span className="text-orange">nos reúne.</span>
          </h1>

          <p className="hero-description">
            Del horno a tu mesa —o hasta la puerta de tu casa. Sabores para compartir, planes para repetir.
          </p>

          <div className="hero-buttons">
            <button type="button" className="btn-primary-red btn-lg" onClick={onMenuClick}>
              <span>Explorar el Menu</span>
              <span aria-hidden="true">→</span>
            </button>

            <button type="button" className="btn-outline-light btn-lg" onClick={onReserveClick}>
              Solicitar Domicilio
            </button>
          </div>
        </div>
      </div>

      <div className="hero-right">
        <img
          src="https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=1100&q=85"
          alt="Pizza artesanal recién horneada con pepperoni, rodajas de tomate y albahaca"
          className="hero-pizza-img"
        />

        <div className="hero-floating-badge">
          <div className="badge-flame-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D81B36" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
            </svg>
          </div>
          <div className="badge-text">
            <strong>Hechas para</strong>
            <strong>disfrutar juntos</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
