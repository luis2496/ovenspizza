import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturesBar from './components/FeaturesBar';
import MenuSection from './components/MenuSection';
import PromotionsSection from './components/PromotionsSection';
import LocationSection from './components/LocationSection';
import OrderSection from './components/OrderSection';
import BookingSection from './components/BookingSection';
import SplashScreen from './components/SplashScreen';
import PizzaDetailModal from './components/PizzaDetailModal';
import './App.css';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentView, setCurrentView] = useState('home');
  const [orderItems, setOrderItems] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [modalPizza, setModalPizza] = useState(null);
  const [showDeliveryOnly, setShowDeliveryOnly] = useState(false);
  const [deliveryFormEmpty, setDeliveryFormEmpty] = useState(false);
  const [deliveryInfo, setDeliveryInfo] = useState(null);
  const [deliverySavedMsg, setDeliverySavedMsg] = useState(false);
  const [menuDefaultCategory, setMenuDefaultCategory] = useState(null);
  const [showTableOnly, setShowTableOnly] = useState(false);
  const [deliveryType, setDeliveryType] = useState(null);
  const [tableReservationData, setTableReservationData] = useState(null);

  const handleEnter = () => {
    setShowSplash(false);
  };

  const goToHome = () => {
    setCurrentView('home');
  };

  const goToMenu = () => {
    setMenuDefaultCategory(null);
    setCurrentView('menu');
  };

  const goToMenuEspeciales = () => {
    setCurrentView('menu');
    setMenuDefaultCategory('especiales');
  };

  const goToPromotions = () => {
    setCurrentView('promotions');
  };

  const goToLocal = () => {
    setCurrentView('local');
  };

  const goToBooking = () => {
    setCurrentView('booking');
  };

  const goToReserva = () => {
    setCurrentView('reserva');
  };

  const handleSolicitarDomicilio = () => {
    setDeliveryFormEmpty(true);
    setShowDeliveryOnly(true);
    goToReserva();
  };

  const handleSolicitarDomicilioEmpty = () => {
    setDeliveryFormEmpty(true);
    setShowDeliveryOnly(true);
    goToReserva();
  };

  const handleEditDelivery = () => {
    setDeliveryFormEmpty(false);
    setShowDeliveryOnly(true);
    goToReserva();
  };

  const handleSolicitarMesa = () => {
    setShowTableOnly(true);
    setShowDeliveryOnly(false);
    setDeliveryFormEmpty(false);
    goToReserva();
  };

  const handleEditTable = () => {
    setShowTableOnly(true);
    setShowDeliveryOnly(false);
    setDeliveryFormEmpty(false);
    goToReserva();
  };

  const handleSubmitDelivery = (data) => {
    setDeliveryInfo(data);
    setDeliverySavedMsg(true);
    goToBooking();
  };

  const handleSubmitTable = (data) => {
    alert('¡Reserva exitosa! Tu solicitud de mesa ha sido enviada.');
    setTableReservationData({
      name: data.name,
      phone: data.phone,
      email: data.email,
      address: 'Reserva de mesa',
      orderDetails: `Fecha: ${data.date}, Hora: ${data.time}, Personas: ${data.guests}${data.notes ? ', Notas: ' + data.notes : ''}`,
      tableDate: data.date,
      tableTime: data.time,
      tableGuests: data.guests,
      tableNotes: data.notes || '',
    });
    setDeliveryType('table');
    setDeliverySavedMsg(false);
    setShowDeliveryOnly(false);
    setShowTableOnly(false);
    goToBooking();
  };

  const handleAddToOrder = ({ pizza, quantity }) => {
    setOrderItems((prev) => {
      const exists = prev.find((item) => item.id === pizza.id);
      if (exists) {
        return prev.map((item) =>
          item.id === pizza.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...pizza, quantity }];
    });
    setCartCount((prev) => prev + quantity);
  };

  const handleUpdateOrderQty = (id, delta) => {
    setOrderItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
    setCartCount((prev) => Math.max(0, prev + delta));
  };

  const handleClearOrder = () => {
    setOrderItems([]);
    setCartCount(0);
    setDeliveryInfo(null);
    setTableReservationData(null);
    setDeliveryType(null);
    setDeliverySavedMsg(false);
  };

  const handleRemoveOrderItem = (id) => {
    setOrderItems((prev) => {
      const item = prev.find((i) => i.id === id);
      if (!item) return prev;
      setCartCount((c) => Math.max(0, c - item.quantity));
      return prev.filter((i) => i.id !== id);
    });
  };

  const handleViewPizza = (pizza) => {
    setModalPizza(pizza);
  };

  return (
    <div className="app-wrapper">
      {showSplash ? (
        <SplashScreen onEnter={handleEnter} />
      ) : (
        <>
          <Navbar
            onOrderClick={goToBooking}
            onReserveClick={handleSolicitarDomicilioEmpty}
            onMenuClick={goToMenu}
            onLocalClick={goToLocal}
            onPromotionsClick={goToPromotions}
            onHomeClick={goToHome}
            cartCount={cartCount}
          />

          <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            {currentView === 'home' ? (
              <>
                <Hero
                  onMenuClick={goToMenu}
                  onOrderClick={goToBooking}
                  onReserveClick={handleSolicitarDomicilioEmpty}
                />
                <FeaturesBar />
              </>
            ) : currentView === 'menu' ? (
              <MenuSection
                onBack={goToHome}
                onAddToOrder={handleAddToOrder}
                onViewPizza={handleViewPizza}
                defaultCategory={menuDefaultCategory}
              />
            ) : currentView === 'promotions' ? (
              <PromotionsSection
                onOrderClick={goToBooking}
                onReserveClick={handleSolicitarDomicilioEmpty}
                onTableClick={handleSolicitarMesa}
                onMenuSpecialsClick={goToMenuEspeciales}
              />
            ) : currentView === 'local' ? (
              <LocationSection
                onReserveClick={handleSolicitarDomicilioEmpty}
                onMenuClick={goToMenu}
              />
            ) : currentView === 'booking' ? (
              <OrderSection
                orderItems={orderItems}
                onUpdateQty={handleUpdateOrderQty}
                onClearOrder={handleClearOrder}
                onRemoveItem={handleRemoveOrderItem}
                onSolicitarDomicilio={handleSolicitarDomicilio}
                deliveryInfo={deliveryInfo}
                deliveryType={deliveryType}
                tableReservationData={tableReservationData}
                deliverySavedMsg={deliverySavedMsg}
                onEditDelivery={handleEditDelivery}
                onEditTable={handleEditTable}
              />
            ) : currentView === 'reserva' ? (
              <BookingSection
                deliveryOnly={showDeliveryOnly}
                tableOnly={showTableOnly}
                onSubmitDelivery={handleSubmitDelivery}
                onSubmitTable={handleSubmitTable}
                onMenuClick={goToMenu}
                onPromotionsClick={goToPromotions}
                onLocalClick={goToLocal}
                deliveryData={deliveryFormEmpty ? null : deliveryInfo}
                tableEditData={tableReservationData}
                confirmOnSubmit={deliveryFormEmpty}
              />
            ) : (
              <BookingSection
                onMenuClick={goToMenu}
                onPromotionsClick={goToPromotions}
                onLocalClick={goToLocal}
              />
            )}
          </main>

          {modalPizza && (
            <PizzaDetailModal
              pizza={modalPizza}
              onClose={() => setModalPizza(null)}
            />
          )}
        </>
      )}
    </div>
  );
}
