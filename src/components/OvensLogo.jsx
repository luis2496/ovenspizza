import React from 'react';

export default function OvensLogo({ size = 'normal' }) {
  return (
    <div className={`brand-wrapper${size === 'large' ? ' brand-lg' : ''}`}>
      <img
        src="/Ovens_Logo.jpg"
        alt="Oven's Pizza"
        className="brand-img"
      />

      <div className="brand-text">
        <span className="brand-title">OVEN&apos;S</span>
        <span className="brand-sub">PIZZA</span>
      </div>
    </div>
  );
}
