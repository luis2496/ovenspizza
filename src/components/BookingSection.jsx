import React, { useState } from 'react';
import OvensLogo from './OvensLogo';

const WHATSAPP_NUMBER = '584245721084';

export default function BookingSection({ deliveryOnly = false, tableOnly = false, onSubmitDelivery, onSubmitTable, onMenuClick, onPromotionsClick, onLocalClick, deliveryData, tableEditData, confirmOnSubmit = false }) {
  const [deliveryForm, setDeliveryForm] = useState({
    name: deliveryData?.name || '',
    phone: deliveryData?.phone || '',
    email: deliveryData?.email || '',
    address: deliveryData?.address || '',
    orderDetails: deliveryData?.orderDetails || '',
  });

  const [tableForm, setTableForm] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    guests: '',
    notes: '',
  });

  React.useEffect(() => {
    if (tableOnly && tableEditData) {
      setTableForm({
        name: tableEditData.name || '',
        phone: tableEditData.phone || '',
        email: tableEditData.email || '',
        date: tableEditData.tableDate || '',
        time: tableEditData.tableTime || '',
        guests: tableEditData.tableGuests || '',
        notes: tableEditData.tableNotes || '',
      });
    }
  }, [tableEditData, tableOnly]);

  const handleDeliverySubmit = (e) => {
    e.preventDefault();
    if (!deliveryForm.name || !deliveryForm.phone || !deliveryForm.email || !deliveryForm.address || !deliveryForm.orderDetails) {
      alert('Por favor completa todos los campos obligatorios.');
      return;
    }

    if (onSubmitDelivery) {
      onSubmitDelivery(deliveryForm);
      if (confirmOnSubmit) {
        alert('Domicilio guardado. Recuerda añadir pizzas a tu pedido en el menú.');
      }
    }
  };

  const handleTableSubmit = (e) => {
    e.preventDefault();
    if (!tableForm.name || !tableForm.phone || !tableForm.email || !tableForm.date || !tableForm.time || !tableForm.guests) {
      alert('Por favor completa todos los campos obligatorios.');
      return;
    }
    const message = [
      '🍽️ *SOLICITUD DE RESERVA DE MESA - OVEN\'S PIZZA*',
      '',
      `*Nombre:* ${tableForm.name}`,
      `*Teléfono:* ${tableForm.phone}`,
      `*Correo:* ${tableForm.email}`,
      `*Fecha:* ${tableForm.date}`,
      `*Hora:* ${tableForm.time}`,
      `*Personas:* ${tableForm.guests}`,
      tableForm.notes ? `*Notas / Ocasión:* ${tableForm.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    if (onSubmitTable) {
      onSubmitTable(tableForm);
    }
  };

  return (
    <div className="booking-footer-wrapper" id="reservar">
      <section className="booking-section">
        <div className="booking-container">
          <header className="booking-header">
            <span className="booking-eyebrow">HAGAMOS UN PLAN</span>
            <h2 className="booking-title">
              ¿Pizza en casa o en nuestro local?
            </h2>
            <p className="booking-subtitle">
              Envíanos tu solicitud y el equipo de Oven&apos;s Pizza podrá contactarte para confirmar disponibilidad y detalles.
            </p>
          </header>

          <div className={`booking-cards-grid${deliveryOnly || tableOnly ? ' booking-cards-grid-single' : ''}`}>
            {(!tableOnly) && (
              <article className="booking-card" id="pedir-domicilio">
              <div className="booking-card-header">
                <h3 className="booking-card-title">Solicitar domicilio</h3>
                <p className="booking-card-subtitle">
                  Cuéntanos qué te apetece y dónde quieres recibirlo.
                </p>
              </div>

              <form onSubmit={handleDeliverySubmit} className="booking-form">
                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="del-name">Nombre *</label>
                    <input
                      id="del-name"
                      type="text"
                      required
                      value={deliveryForm.name}
                      onChange={(e) =>
                        setDeliveryForm({ ...deliveryForm, name: e.target.value })
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="del-phone">Teléfono *</label>
                    <input
                      id="del-phone"
                      type="tel"
                      required
                      value={deliveryForm.phone}
                      onChange={(e) =>
                        setDeliveryForm({ ...deliveryForm, phone: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="del-email">Correo electrónico *</label>
                    <input
                      id="del-email"
                      type="email"
                      required
                      value={deliveryForm.email}
                      onChange={(e) =>
                        setDeliveryForm({ ...deliveryForm, email: e.target.value })
                      }
                    />
                </div>

                <div className="form-group">
                  <label htmlFor="del-address">Dirección de entrega *</label>
                  <input
                    id="del-address"
                    type="text"
                    required
                    value={deliveryForm.address}
                    onChange={(e) =>
                      setDeliveryForm({ ...deliveryForm, address: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="del-order">Detalles del pedido *</label>
                  <textarea
                    id="del-order"
                    rows="3"
                    required
                    placeholder="Pizzas, cantidades y cualquier preferencia"
                    value={deliveryForm.orderDetails}
                    onChange={(e) =>
                      setDeliveryForm({
                        ...deliveryForm,
                        orderDetails: e.target.value,
                      })
                    }
                  />
                </div>

                <button type="submit" className="btn-primary-red btn-full">
                  <span>Enviar solicitud de pedido</span>
                  <span aria-hidden="true">→</span>
                </button>

                <p className="form-footnote">
                  El pedido y el reparto quedan sujetos a confirmación del local.
                </p>
              </form>
            </article>
            )}

            {!deliveryOnly && (
            <article className="booking-card">
              <div className="booking-card-header">
                <h3 className="booking-card-title">Solicitar una mesa</h3>
                <p className="booking-card-subtitle">
                  Reserva un momento para compartir con los tuyos.
                </p>
              </div>

              <form onSubmit={handleTableSubmit} className="booking-form">
                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="res-name">Nombre *</label>
                    <input
                      id="res-name"
                      type="text"
                      required
                      value={tableForm.name}
                      onChange={(e) =>
                        setTableForm({ ...tableForm, name: e.target.value })
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="res-phone">Teléfono *</label>
                    <input
                      id="res-phone"
                      type="tel"
                      required
                      value={tableForm.phone}
                      onChange={(e) =>
                        setTableForm({ ...tableForm, phone: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="res-email">Correo electrónico *</label>
                  <input
                    id="res-email"
                    type="email"
                    required
                    value={tableForm.email}
                    onChange={(e) =>
                      setTableForm({ ...tableForm, email: e.target.value })
                    }
                  />
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="res-date">Fecha *</label>
                    <input
                      id="res-date"
                      type="date"
                      required
                      value={tableForm.date}
                      onChange={(e) =>
                        setTableForm({ ...tableForm, date: e.target.value })
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="res-time">Hora *</label>
                    <input
                      id="res-time"
                      type="time"
                      required
                      value={tableForm.time}
                      onChange={(e) =>
                        setTableForm({ ...tableForm, time: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="res-guests">Número de personas *</label>
                  <input
                    id="res-guests"
                    type="number"
                    min="1"
                    max="30"
                    required
                    value={tableForm.guests}
                    onChange={(e) =>
                      setTableForm({ ...tableForm, guests: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="res-notes">Notas u ocasión especial</label>
                  <textarea
                    id="res-notes"
                    rows="3"
                    placeholder="Por ejemplo, una celebración o reunión de equipo"
                    value={tableForm.notes}
                    onChange={(e) =>
                      setTableForm({ ...tableForm, notes: e.target.value })
                    }
                  />
                </div>

                <button type="submit" className="btn-primary-red btn-full">
                  <span>Enviar solicitud de reserva</span>
                  <span aria-hidden="true">→</span>
                </button>

                <p className="form-footnote">
                  Tu mesa estará reservada solo cuando el local te la confirme.
                </p>
              </form>
            </article>
            )}
          </div>
        </div>
      </section>

      <footer className="ovens-footer">
        <div className="ovens-footer-container">
          <a href="#inicio" className="footer-logo-link">
            <OvensLogo />
          </a>

          <p className="footer-tagline">
            Pizza para compartir. Momentos para recordar.
          </p>

          <nav className="footer-links">
            <a href="#menu" onClick={(e) => { e.preventDefault(); onMenuClick?.(); }}>Menú</a>
            <a href="#promociones" onClick={(e) => { e.preventDefault(); onPromotionsClick?.(); }}>Promociones</a>
            <a href="#local" onClick={(e) => { e.preventDefault(); onLocalClick?.(); }}>El local</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
