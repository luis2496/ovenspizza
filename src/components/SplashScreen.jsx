import React from 'react';
import OvensLogo from './OvensLogo';

export default function SplashScreen({ onEnter }) {
  return (
    <div className="splash-screen">
      <div className="splash-content">
        <div className="splash-logo">
          <OvensLogo size="large" />
        </div>

        <h2 className="splash-message">
          Todo es posible para el que cree.
        </h2>

        <button
          type="button"
          className="btn-primary-red btn-lg splash-enter-btn"
          onClick={onEnter}
        >
          <span>Excelencia y pasión hacia el futuro</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
