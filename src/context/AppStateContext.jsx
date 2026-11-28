import React, { createContext, useCallback, useContext, useState } from 'react';
import { PRICING_PLANS } from '../data/landingData';

const AppStateContext = createContext(null);

/**
 * Shared client-side state for plan selection across Pricing, Get Started,
 * and Contact pages, plus lightweight toast notifications.
 */
export function AppStateProvider({ children }) {
  const [selectedPlan, setSelectedPlan] = useState(PRICING_PLANS[1].formValue);
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [toasts, setToasts] = useState([]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback((message, tone = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, tone }]);
    window.setTimeout(() => {
      dismissToast(id);
    }, 3600);
  }, [dismissToast]);

  return (
    <AppStateContext.Provider
      value={{
        selectedPlan,
        setSelectedPlan,
        billingCycle,
        setBillingCycle,
        toasts,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return ctx;
}
