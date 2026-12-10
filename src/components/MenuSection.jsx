import React, { useState } from 'react';
import { PIZZAS_MENU } from '../data/pizzasData';
import { PizzaIcon } from './icons/PizzaIcon';

const CATEGORIES = [
  { key: 'pequenas', label: 'Pizzas Pequeñas', icon: <PizzaIcon size={46} /> },
  { key: 'medianas', label: 'Pizzas Medianas', icon: <PizzaIcon size={46} /> },
  { key: 'especiales', label: 'Especiales', icon: '⭐' },
  { key: 'calzones', label: 'Calzones', icon: '🥟' },
  { key: 'adicionales', label: 'Adicionales', icon: '🧄' },
  { key: 'bebidas', label: 'Bebidas', icon: '🥤' },
];

const CATEGORY_LABELS = {
  pequenas: 'Pizzas Pequeñas',
  medianas: 'Pizzas Medianas',
  especiales: 'Especiales',
  calzones: 'Calzones',
  adicionales: 'Adicionales',
  bebidas: 'Bebidas',
};

export default function MenuSection({ onBack, onAddToOrder, onViewPizza, defaultCategory }) {
  const [quantities, setQuantities] = useState({});
  const [activeCategory, setActiveCategory] = useState(defaultCategory || null);
  const activeCategoryObj = CATEGORIES.find((c) => c.key === activeCategory);

  const formatUsd = (value) => `US$ ${value.toFixed(2).replace('.', ',')}`;

  const increment = (id) => {
    setQuantities((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const decrement = (id) => {
    setQuantities((prev) => {
      const current = prev[id] || 0;
      if (current <= 0) return prev;
      return { ...prev, [id]: current - 1 };
    });
  };

  const addToOrder = (pizza) => {
    const qty = quantities[pizza.id] || 1;
    if (qty > 0) {
      onAddToOrder({ pizza, quantity: qty });
      setQuantities((prev) => ({ ...prev, [pizza.id]: 0 }));
    }
  };

  const categoryPizzas = activeCategory
    ? PIZZAS_MENU.filter((p) => p.category === activeCategory)
    : [];

  return (
    <section className="menu-section" id="menu">
      <PizzaIcon className="menu-bg-icon" size={420} />

      <div className="menu-container">
        <div className="menu-header-split">
          <div className="menu-header-left">
            <div className="menu-eyebrow">
              <span className="menu-eyebrow-line" />
              <span>NUESTRO MENÚ</span>
            </div>
            <h2 className="menu-title">
              Una pizza para cada antojo.
            </h2>
          </div>

          <div className="menu-sizes">
            <button type="button" className="menu-size-btn">
              <span className="menu-size-icon" aria-hidden="true">
                <PizzaIcon size={50} />
              </span>
              <span className="menu-size-desc">INDIVIDUAL</span>
              <span className="menu-size-label">24 cm</span>
              <span className="menu-size-desc">1 persona</span>
            </button>
            <button type="button" className="menu-size-btn">
              <span className="menu-size-icon" aria-hidden="true">
                <PizzaIcon size={50} />
              </span>
              <span className="menu-size-desc">PARA COMPARTIR</span>
              <span className="menu-size-label">35 cm</span>
              <span className="menu-size-desc">2 o 3 personas</span>
            </button>
          </div>

          <div className="menu-header-actions">
            {onBack && (
              <button
                type="button"
                className="menu-back-btn"
                onClick={onBack}
                aria-label="Volver al inicio"
              >
                ← Volver
              </button>
            )}
          </div>
        </div>

        <p className="menu-subtitle">
          Selecciona una categoría para ver sus productos.
        </p>

        {activeCategory ? (
          <>
            <div className="menu-breadcrumb">
              <button
                type="button"
                className="menu-back-category"
                onClick={() => setActiveCategory(null)}
              >
                ← Todas las categorías
              </button>
            </div>

            <div className="menu-folder">
              <div className="menu-folder-header">
                <span className="menu-folder-icon" aria-hidden="true">
                  {activeCategoryObj?.icon}
                </span>
                <span className="menu-folder-title">
                  {CATEGORY_LABELS[activeCategory]}
                </span>
              </div>

              <div className="pizzas-grid">
                {categoryPizzas.length === 0 ? (
                  <p className="menu-no-results">
                    No se encontraron productos en esta categoría.
                  </p>
                ) : (
                  categoryPizzas.map((pizza) => {
                    const qty = quantities[pizza.id] || 0;
                    return (
                      <article key={pizza.id} className="pizza-card">
                        <div className="pizza-card-media">
                          <img
                            src={pizza.image}
                            alt={`Pizza ${pizza.name}`}
                            className="pizza-card-img"
                            loading="lazy"
                          />
                        </div>

                        <div className="pizza-card-body">
                          <div>
                            <h3 className="pizza-card-title">{pizza.name}</h3>
                            <span className="pizza-card-price">{formatUsd(pizza.price)}</span>
                            <p className="pizza-card-desc">{pizza.description}</p>
                          </div>

                          <div className="pizza-card-tags">
                            {pizza.tags.map((tag) => (
                              <span key={tag} className="pizza-tag-pill">{tag}</span>
                            ))}
                          </div>

                          <div className="pizza-card-actions">
                            {qty === 0 ? (
                              <button
                                type="button"
                                className="btn-primary-red btn-sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  increment(pizza.id);
                                }}
                              >
                                <span>Añadir al pedido</span>
                              </button>
                            ) : (
                              <>
                                <div className="pizza-qty-selector">
                                  <button
                                    type="button"
                                    className="pizza-qty-btn"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      decrement(pizza.id);
                                    }}
                                    disabled={qty <= 1}
                                    aria-label="Disminuir cantidad"
                                  >
                                    −
                                  </button>
                                  <span className="pizza-qty-value">{qty}</span>
                                  <button
                                    type="button"
                                    className="pizza-qty-btn"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      increment(pizza.id);
                                    }}
                                    aria-label="Aumentar cantidad"
                                  >
                                    +
                                  </button>
                                </div>
                                <button
                                  type="button"
                                  className="btn-primary-red btn-sm"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    addToOrder(pizza);
                                  }}
                                >
                                  <span>Añadir al pedido</span>
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="menu-categories-grid">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                className="menu-category-card"
                onClick={() => setActiveCategory(cat.key)}
              >
                <span className="menu-category-icon">{cat.icon}</span>
                <span className="menu-category-label">{cat.label}</span>
              </button>
            ))}
          </div>
        )}

        {!activeCategory && (
          <p className="menu-footer-note">
            Pregunta por tamaños, ingredientes adicionales y disponibilidad al solicitar tu pedido.
          </p>
        )}
      </div>
    </section>
  );
}
