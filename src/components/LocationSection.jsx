import React from 'react';

export default function LocationSection({ onReserveClick, onMenuClick }) {
  return (
    <section className="location-section" id="local">
      <div className="location-container">
        {/* Columna Izquierda: Imagen del local */}
        <div className="location-media">
          <img
            src="/localOvens.jpg"
            alt="Amigos compartiendo una pizza recién horneada en el local de Oven's Pizza"
            className="location-img"
            loading="lazy"
          />
        </div>

        {/* Columna Derecha: Información y CTA */}
        <div className="location-content">
          {/* Cabecera: titular */}
          <div className="location-header-split">
            <div className="location-header-left">
              <div className="location-eyebrow">
                <span className="location-eyebrow-line" />
                <span>VEN A VERNOS</span>
              </div>
              <h2 className="location-title">
                Tu mesa te está esperando.
              </h2>
            </div>
          </div>

          <p className="location-description">
            Un espacio para conversaciones largas, risas espontáneas y esa última porción que nadie quiere dejar.
          </p>

          {/* Lista de detalles con divisores */}
          <div className="location-details-list">
            <div className="location-detail-item">
              <div className="location-detail-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div>
                <h3 className="location-detail-title">Ubicación</h3>
                <a
                  href="https://maps.app.goo.gl/qSFaYB2SNBpk22hq5?g_st=aw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="location-map-link"
                  aria-label="Ver ubicación en Google Maps"
                >
                  <span className="location-detail-text">
                    Consulta la dirección exacta con el local antes de visitarnos.
                  </span>
                  <span className="location-map-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </div>
            </div>

            <div className="location-detail-item">
              <div className="location-detail-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <div>
                <h3 className="location-detail-title">Horarios de atencion</h3>
                <p className="location-detail-text">
                  Miercoles a Lunes. 6:00 p.m - 11:00 p.m.
                </p>
              </div>
            </div>
          </div>

          {/* Redes sociales de la pizzería */}
          <div className="location-socials">
            <a
              href="https://www.facebook.com/share/1Dvg7ELejH/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn social-btn-facebook"
              aria-label="Síguenos en Facebook"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true">
                <path d="M22.676 0H1.324C.594 0 0 .594 0 1.324v21.351C0 23.407.594 24 1.324 24h11.494v-7.908h-2.54v-3h2.54V9.298c0-2.512 1.584-3.868 3.816-3.868 1.063 0 2.172.117 2.332.131v3.241h-1.48c-1.318 0-1.72.687-1.72 1.489v1.977h2.773l-.423 2.949h-2.35v7.908H22.676c.729 0 1.324-.593 1.324-1.324V1.324C24 .593 23.405 0 22.676 0" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/ovens_pizza_?lqvp=ZmY1YTdxMTZ3YnRp"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn social-btn-instagram"
              aria-label="Síguenos en Instagram"
            >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="#ffffff" strokeWidth="2" />
              <circle cx="12" cy="12" r="4.5" fill="none" stroke="#ffffff" strokeWidth="2" />
              <circle cx="17.5" cy="6.5" r="1.2" fill="#ffffff" />
            </svg>
            </a>
            <a
              href="https://wa.me/584245721084"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn social-btn-whatsapp"
              aria-label="Contáctanos por WhatsApp"
            >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            </a>
          </div>

          <div className="location-cta-wrapper">
            <button
              type="button"
              className="btn-primary-red btn-lg"
              onClick={onMenuClick || onReserveClick}
            >
              <span>Solicitar Menu</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
