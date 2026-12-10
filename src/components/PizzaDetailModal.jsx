import React from 'react';

export default function PizzaDetailModal({ pizza, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Cerrar"
        >
          ✕
        </button>

        <div className="modal-image">
          <img
            src={pizza.image}
            alt={`Pizza ${pizza.name}`}
            className="modal-img"
          />
        </div>

        <div className="modal-body">
          <h3 className="modal-title">{pizza.name}</h3>
          <p className="modal-description">{pizza.description}</p>
        </div>
      </div>
    </div>
  );
}
