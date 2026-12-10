import React, { useState } from 'react';
import OvensLogo from './OvensLogo';

const WHATSAPP_NUMBER = '584245721084';

const formatUsd = (value) => `US$ ${value.toFixed(2).replace('.', ',')}`;

const getTodayISO = () => {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

const getCurrentTime = () => {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  return `${hh}:${min}`;
};

export default function OrderSection({ orderItems, onUpdateQty, onClearOrder, onRemoveItem, onSolicitarDomicilio, deliveryInfo, tableReservationData, deliveryType, deliverySavedMsg, onEditDelivery, onEditTable }) {
  const [orderDate, setOrderDate] = useState(getTodayISO());
  const [orderTime, setOrderTime] = useState(getCurrentTime());
  const [comments, setComments] = useState({});
  const [openComment, setOpenComment] = useState(null);

  const totalEstimated = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const toggleComment = (id) => {
    setOpenComment((prev) => (prev === id ? null : id));
  };

  const handleCommentChange = (id, value) => {
    setComments((prev) => ({ ...prev, [id]: value }));
  };

  const handlePrepareWhatsApp = () => {
    if (orderItems.length === 0) return;

    const lines = orderItems.map((item) => {
      const comment = comments[item.id] ? ` (${comments[item.id]})` : '';
      return `• ${item.quantity}x Pizza ${item.name} (${formatUsd(item.price * item.quantity)})${comment}`;
    });

    const [y, m, d] = orderDate.split('-');
    const formattedDate = orderDate ? `${d}/${m}/${y}` : 'Por confirmar';

    const message = [
      '*NUEVO PEDIDO - OVEN\'S PIZZA*',
      '',
      '*Selección:*',
      ...lines,
      '',
      ...(tableReservationData
        ? [
            '*Datos de reserva de mesa:*',
            `*Nombre:* ${tableReservationData.name}`,
            `*Teléfono:* ${tableReservationData.phone}`,
            `*Correo:* ${tableReservationData.email}`,
            '*Reserva:* ',
            `*Fecha:* ${tableReservationData.tableDate}`,
            `*Hora:* ${tableReservationData.tableTime}`,
            `*Personas:* ${tableReservationData.tableGuests}`,
            tableReservationData.tableNotes ? ` *Notas:* ${tableReservationData.tableNotes}` : '',
            '',
          ]
        : deliveryInfo
          ? [
              '*Datos de entrega:*',
              `*Nombre:* ${deliveryInfo.name}`,
              `*Teléfono:* ${deliveryInfo.phone}`,
              `*Correo:* ${deliveryInfo.email}`,
              `*Dirección:* ${deliveryInfo.address}`,
              `*Pedido:* ${deliveryInfo.orderDetails}`,
              '',
            ]
          : []),
      `*Total estimado:* ${formatUsd(totalEstimated)}`,
      `*Fecha:* ${formattedDate}`,
      `*Hora:* ${orderTime || 'Lo antes posible'}`,
    ].join('\n');

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
    onClearOrder();
  };

  const handleCancelOrder = () => {
    onClearOrder();
    setOrderDate(getTodayISO());
    setOrderTime(getCurrentTime());
    setComments({});
    setOpenComment(null);
  };

  return (
    <section className="order-section" id="mi-pedido">
      <div className="order-section-container">
        <div className="order-guide-col">
          <div className="order-eyebrow-row">
            <span className="order-eyebrow-line" />
            <span>TU PRÓXIMA PIZZA</span>
          </div>

          <h2 className="order-guide-title">
            Elige el momento. Nosotros ponemos el sabor.
          </h2>

          <p className="order-guide-desc">
            Prepara tu pedido en unos pasos y compártelo por WhatsApp. El local confirmará el precio final, la disponibilidad y la entrega antes de prepararlo.
          </p>

          <ul className="order-steps-list">
            <li className="order-step-item">
              <span className="order-step-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 11h.01" />
                  <path d="M11 15h.01" />
                  <path d="M16 16h.01" />
                  <path d="m2 16 20 6-6-20A20 20 0 0 0 2 16" />
                  <path d="M5.71 17.11a17.04 17.04 0 0 1 11.4-11.4" />
                </svg>
              </span>
              <span>Elige tu favorita</span>
            </li>

            <li className="order-step-item">
              <span className="order-step-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </span>
              <span>Indica cuándo la quieres</span>
            </li>

            <li className="order-step-item">
              <span className="order-step-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </span>
              <span>Confirma los detalles con el local</span>
            </li>
          </ul>
        </div>

        <div className="order-card-col">
            <div className="selection-card">
              <div className="selection-card-brand">
              <OvensLogo size="large" />
            </div>

            <span className="selection-eyebrow">TU SELECCIÓN</span>
            <h3 className="selection-title">Mi pedido</h3>

            {orderItems.length > 0 ? (
              <>
                <ul className="selected-pizzas-list">
                  {orderItems.map((item) => (
                    <li key={item.id} className="selected-pizza-item">
                      <div>
                        <strong>{item.name}</strong>
                        <span>{item.quantity} x {formatUsd(item.price)} c/u</span>
                      </div>
                      <div className="selected-pizza-controls">
                        <span className="selected-pizza-qty">
                          {formatUsd(item.price * item.quantity)}
                        </span>
                        <button
                          type="button"
                          className="pizza-comment-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleComment(item.id);
                          }}
                          aria-label="Agregar comentario a la pizza"
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          className="pizza-remove-btn"
                          onClick={() => onRemoveItem?.(item.id)}
                          aria-label="Eliminar esta pizza del pedido"
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                          </svg>
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                {openComment !== null && (
                  <div className="pizza-comment-box">
                    <label className="pizza-comment-label">
                      Comentario para <strong>{orderItems.find((i) => i.id === openComment)?.name}</strong>
                    </label>
                    <textarea
                      className="pizza-comment-input"
                      placeholder="Ej: sin cebolla, extra queso, bien cocida..."
                      value={comments[openComment] || ''}
                      onChange={(e) => handleCommentChange(openComment, e.target.value)}
                      rows={2}
                    />
                    <div className="pizza-comment-actions">
                      <button
                        type="button"
                        className="btn-cancel-outline btn-sm"
                        onClick={() => setOpenComment(null)}
                      >
                        Cancelar
                      </button>
                      <button
                        type="button"
                        className="btn-primary-red btn-sm"
                        onClick={() => setOpenComment(null)}
                      >
                        Guardar
                      </button>
                    </div>
                  </div>
                )}

                {(deliveryInfo || tableReservationData) && (
                  <div className="delivery-info-box">
                    <div className="delivery-info-header">
                      <h4 className="delivery-info-title">
                        {deliveryType === 'table' || tableReservationData ? 'Datos de reserva de mesa' : 'Datos de entrega'}
                      </h4>
                      <button
                        type="button"
                        className="delivery-edit-btn"
                        onClick={() => {
                          if (deliveryType === 'table' || tableReservationData) {
                            onEditTable();
                          } else {
                            onEditDelivery();
                          }
                        }}
                        aria-label="Editar datos"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                      </button>
                    </div>
                    <p><strong>Nombre:</strong> {(deliveryInfo || tableReservationData)?.name}</p>
                    <p><strong>Teléfono:</strong> {(deliveryInfo || tableReservationData)?.phone}</p>
                    <p><strong>Correo:</strong> {(deliveryInfo || tableReservationData)?.email}</p>
                    {deliveryType === 'table' || tableReservationData ? (
                      <>
                        <p><strong>Reserva:</strong></p>
                        <p><strong>Fecha:</strong> {tableReservationData?.tableDate}</p>
                        <p><strong>Hora:</strong> {tableReservationData?.tableTime}</p>
                        <p><strong>Personas:</strong> {tableReservationData?.tableGuests}</p>
                        {tableReservationData?.tableNotes && (
                          <p><strong>Notas:</strong> {tableReservationData.tableNotes}</p>
                        )}
                      </>
                    ) : (
                      <>
                        <p><strong>Dirección:</strong> {deliveryInfo?.address}</p>
                        <p><strong>Pedido:</strong> {deliveryInfo?.orderDetails}</p>
                      </>
                    )}
                  </div>
                )}

                <div className="selection-divider" />

                <button
                  type="button"
                  className={`btn-primary-red btn-full${orderItems.length > 0 && !deliveryInfo && !tableReservationData ? ' btn-pulse' : ''}`}
                  disabled={orderItems.length === 0 || tableReservationData || deliveryInfo}
                  onClick={onSolicitarDomicilio}
                >
                  <span>Solicitar domicilio</span>
                  <span aria-hidden="true">→</span>
                </button>

                <div className="selection-total-row">
                  <span>Total estimado</span>
                  <strong className="selection-total-price">
                    {formatUsd(totalEstimated)}
                  </strong>
                </div>
              </>
            ) : (
              <div className="order-empty">
                <p>No hay pizzas en tu pedido todavía.</p>
                <p className="order-empty-hint">Ve al menú y añade tus favoritas.</p>
              </div>
            )}

            <div className="selection-datetime-grid">
              <div className="selection-field">
                <label htmlFor="sel-date">Fecha del pedido</label>
                <input
                  id="sel-date"
                  type="date"
                  className="selection-input"
                  value={orderDate}
                  readOnly
                />
              </div>

              <div className="selection-field">
                <label htmlFor="sel-time">Hora del pedido</label>
                <input
                  id="sel-time"
                  type="time"
                  className="selection-input"
                  value={orderTime}
                  readOnly
                />
              </div>
            </div>

            <p className="selection-helper">
              Indica cuándo lo quieres. Precios orientativos; Oven&apos;s Pizza confirmará la disponibilidad, el total final y el reparto por WhatsApp.
            </p>

            <div className="selection-actions">
              <button
                type="button"
                className="btn-primary-red btn-full"
                disabled={orderItems.length === 0}
                onClick={handlePrepareWhatsApp}
              >
                <span>Preparar pedido en WhatsApp</span>
                <span aria-hidden="true">↗</span>
              </button>

              <button
                type="button"
                className="btn-cancel-outline"
                onClick={handleCancelOrder}
              >
                Cancelar pedido
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
