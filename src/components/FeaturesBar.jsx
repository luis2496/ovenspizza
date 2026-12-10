import React from 'react';

const FEATURES = [
  {
    id: 'home',
    title: 'En casa, como te gusta',
    subtitle: 'Solicita tu pedido a domicilio',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D81B36" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    id: 'gather',
    title: 'Un lugar para reunirse',
    subtitle: 'Familia, pareja y amigos',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D81B36" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    id: 'groups',
    title: 'Para grupos y oficinas',
    subtitle: 'Comparte la ocasión con pizza',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D81B36" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
];

export default function FeaturesBar() {
  return (
    <section className="features-bar">
      <div className="features-grid">
        {FEATURES.map((item) => (
          <div key={item.id} className="feature-item">
            <div className="feature-icon-box" aria-hidden="true">
              {item.icon}
            </div>
            <div className="feature-copy">
              <h2 className="feature-title">{item.title}</h2>
              <p className="feature-subtitle">{item.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
