
import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Page, MenuItem, CartItem, Extra, Variant } from './types';
import { MENU_DATA } from './constants';
import MenuScreen from './components/MenuScreen';
import OffersScreen from './components/OffersScreen';
import AboutScreen from './components/AboutScreen';
import LocationScreen from './components/LocationScreen';
import CartScreen from './components/CartScreen';
import Navigation from './components/Navigation';
import Header from './components/Header';
import AIChatButton from './components/AIChatButton';

const AppContent: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const saved = localStorage.getItem('daAlooCart');
    if (saved) {
      try {
        setCart(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse cart", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('daAlooCart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = useCallback((item: MenuItem, variant?: Variant, selectedExtras: Extra[] = []) => {
    setCart(prev => {
      const price = typeof item.price === 'string' ? parseInt(item.price) : item.price;
      const basePrice = variant ? variant.price : price;
      const extrasPrice = selectedExtras.reduce((sum, e) => sum + e.price, 0);
      
      const newItem: CartItem = {
        id: `${item.name}-${variant?.name || 'default'}-${selectedExtras.map(e => e.name).join('-')}`,
        name: item.name,
        basePrice,
        variant,
        extras: selectedExtras,
        quantity: 1,
        totalPrice: basePrice + extrasPrice
      };

      const existingIndex = prev.findIndex(i => i.id === newItem.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        updated[existingIndex].totalPrice = (updated[existingIndex].basePrice + extrasPrice) * updated[existingIndex].quantity;
        return updated;
      }
      return [...prev, newItem];
    });
  }, []);

  const updateQuantity = useCallback((id: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQty = Math.max(0, item.quantity + delta);
          if (newQty === 0) return null as any;
          const extrasPrice = item.extras.reduce((sum, e) => sum + e.price, 0);
          return {
            ...item,
            quantity: newQty,
            totalPrice: (item.basePrice + extrasPrice) * newQty
          };
        }
        return item;
      }).filter(Boolean);
    });
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    localStorage.removeItem('daAlooCart');
  }, []);

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-[#FFF9C4] relative overflow-hidden shadow-2xl">
      <Header />
      
      <main className="flex-1 overflow-y-auto pb-24 no-scrollbar">
        <Routes>
          <Route path="/" element={<MenuScreen onAdd={addToCart} />} />
          <Route path="/offers" element={<OffersScreen />} />
          <Route path="/about" element={<AboutScreen />} />
          <Route path="/location" element={<LocationScreen cart={cart} onComplete={clearCart} />} />
          <Route path="/cart" element={<CartScreen cart={cart} onUpdateQty={updateQuantity} onCheckout={() => navigate('/location')} />} />
        </Routes>
      </main>

      <AIChatButton cart={cart} />
      <Navigation cartCount={cart.reduce((sum, i) => sum + i.quantity, 0)} />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
