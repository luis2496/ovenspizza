import React from 'react';

export default function PromotionsSection({ onOrderClick, onReserveClick, onTableClick, onMenuSpecialsClick }) {
  return (
    <section className="promotions-section" id="promociones">
      <div className="promotions-container">
        <header className="promotions-header">
          <span className="promotions-eyebrow">SIEMPRE HAY UN BUEN MOTIVO</span>
          <h2 className="promotions-title">Planes que saben mejor con pizza.</h2>
        </header>

        <div className="promotions-grid">
          <article className="promo-card promo-card-red" onClick={onOrderClick}>
            <div className="promo-card-content">
              <span className="promo-card-eyebrow">PARA COMPARTIR</span>
              <h3 className="promo-card-title">Noche de pizza en casa</h3>
              <p className="promo-card-desc">
                Arma tu plan favorito y consulta las promociones vigentes al hacer tu pedido.
              </p>
              <button
                type="button"
                className="promo-card-link"
                onClick={(e) => {
                  e.stopPropagation();
                  onMenuSpecialsClick?.();
                }}
              >
                <span>Consultar al pedir</span>
                <span aria-hidden="true">↗</span>
              </button>
            </div>
            <div className="promo-decorative-ring" aria-hidden="true" />
          </article>

          <article className="promo-card promo-card-blue" onClick={onReserveClick}>
            <div className="promo-card-content">
              <span className="promo-card-eyebrow">GRUPOS Y EVENTOS</span>
              <h3 className="promo-card-title">Más personas, más momentos</h3>
              <p className="promo-card-desc">
                ¿Reunión de oficina o celebración? Cuéntanos tu plan y pregunta por opciones para grupos.
              </p>
              <button
                type="button"
                className="promo-card-link"
                onClick={(e) => {
                  e.stopPropagation();
                  onTableClick?.();
                }}
              >
                <span>Solicitar una mesa</span>
                <span aria-hidden="true">↗</span>
              </button>
            </div>
            <div className="promo-decorative-ring" aria-hidden="true" />
          </article>
        </div>
      </div>
    </section>
  );
}
