import React, { useState, useEffect } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { SearchModal } from './components/SearchModal';
import { QuickviewModal, AuthModal } from './components/QuickviewModal';
import { ToastContainer } from './components/Toast';

import { HomeView } from './views/HomeView';
import { ShopView } from './views/ShopView';
import { ProductView } from './views/ProductView';
import { AccountView } from './views/AccountView';
import { StaffPortal } from './views/StaffPortal';
import { AboutView } from './views/AboutView';
import { CustomerCareView } from './views/CustomerCareView';
import { OrderConfirmationView } from './views/OrderConfirmationView';

const checkIsStaffRoute = (): boolean => {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '');
  const hash = window.location.hash.toLowerCase().replace(/\/+$/, '');
  return (
    path === '/staff-portal' ||
    path.startsWith('/staff-portal/') ||
    hash === '#/staff-portal' ||
    hash === '#staff-portal'
  );
};

const AppContent: React.FC = () => {
  const { activeView } = useStore();
  const [isStaffRoute, setIsStaffRoute] = useState<boolean>(checkIsStaffRoute);

  useEffect(() => {
    const handleLocationChange = () => {
      setIsStaffRoute(checkIsStaffRoute());
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    handleLocationChange();

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const handleExitStaffPortal = () => {
    window.history.pushState({}, '', '/');
    setIsStaffRoute(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF3EB] text-[#2A0D18] selection:bg-[#3B1020] selection:text-[#FAF3EB]">
      {!isStaffRoute && <Navbar />}

      <main className="flex-1">
        {isStaffRoute ? (
          <StaffPortal onExit={handleExitStaffPortal} />
        ) : (
          <>
            {activeView === 'home' && <HomeView />}
            {activeView === 'shop' && <ShopView />}
            {activeView === 'product' && <ProductView />}
            {activeView === 'account' && <AccountView />}
            {activeView === 'about' && <AboutView />}
            {activeView === 'customer-care' && <CustomerCareView />}
            {activeView === 'order-confirmation' && <OrderConfirmationView />}
          </>
        )}
      </main>

      {!isStaffRoute && <Footer />}

      {!isStaffRoute && (
        <>
          <CartDrawer />
          <CheckoutModal />
          <SearchModal />
          <QuickviewModal />
          <AuthModal />
        </>
      )}

      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
