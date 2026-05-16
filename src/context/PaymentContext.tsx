import React, { useEffect, useState, createContext, useContext } from 'react';
const STORAGE_KEY = 'betkitaa_purchased_slips_v1';
export interface PurchaseRecord {
  slipId: string;
  orderId: string;
  transactionId?: string | null;
  reference?: string | null;
  channel?: string | null;
  amount: number;
  phone: string;
  purchasedAt: string;
}
interface PaymentContextType {
  purchases: Record<string, PurchaseRecord>;
  isSlipPurchased: (slipId: string) => boolean;
  getPurchase: (slipId: string) => PurchaseRecord | undefined;
  recordPurchase: (record: PurchaseRecord) => void;
  clearPurchases: () => void;
}
const PaymentContext = createContext<PaymentContextType | undefined>(undefined);
function loadPurchases(): Record<string, PurchaseRecord> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}
function savePurchases(purchases: Record<string, PurchaseRecord>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(purchases));
  } catch {

    // ignore quota errors
  }}
export function PaymentProvider({ children }: {children: ReactNode;}) {
  const [purchases, setPurchases] = useState<Record<string, PurchaseRecord>>({});
  useEffect(() => {
    setPurchases(loadPurchases());
  }, []);
  const isSlipPurchased = (slipId: string) => {
    return Boolean(purchases[slipId]);
  };
  const getPurchase = (slipId: string) => purchases[slipId];
  const recordPurchase = (record: PurchaseRecord) => {
    setPurchases((prev) => {
      const next = {
        ...prev,
        [record.slipId]: record
      };
      savePurchases(next);
      return next;
    });
  };
  const clearPurchases = () => {
    setPurchases({});
    savePurchases({});
  };
  return (
    <PaymentContext.Provider
      value={{
        purchases,
        isSlipPurchased,
        getPurchase,
        recordPurchase,
        clearPurchases
      }}>
      
      {children}
    </PaymentContext.Provider>);

}
export function usePayment() {
  const ctx = useContext(PaymentContext);
  if (!ctx) throw new Error('usePayment must be used within PaymentProvider');
  return ctx;
}