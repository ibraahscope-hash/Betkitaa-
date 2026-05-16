import React, { useState, createContext, useContext, useEffect, useCallback, ReactNode } from 'react';
import { api } from '../services/api';

interface Slip {
  id: string;
  title: string;
  description: string | null;
  booking_code: string | null;
  bookmaker: string;
  total_odds: number;
  stake_amount: number | null;
  potential_win: number | null;
  price: number;
  is_free: boolean;
  status: 'pending' | 'won' | 'lost' | 'void';
  kickoff_time: string;
  created_at: string;
  selections?: any[];
}

interface TipsterUser {
  id: string;
  name: string;
  username: string;
  avatar: string | null;
  verified: boolean;
  win_rate: number;
}

interface TipsterContextType {
  // State
  slips: Slip[];
  loading: boolean;
  error: string | null;
  
  // Auth
  isTipsterLoggedIn: boolean;
  tipsterUser: TipsterUser | null;
  tipsterLogin: (email: string, password: string) => Promise<boolean>;
  tipsterLogout: () => void;
  
  // Slips
  fetchSlips: () => Promise<void>;
  createSlip: (data: any) => Promise<boolean>;
  updateSlip: (data: any) => Promise<boolean>;
  deleteSlip: (id: string) => Promise<boolean>;
  
  // Helpers
  getSlipById: (id: string) => Slip | undefined;
}

const TipsterContext = createContext<TipsterContextType | undefined>(undefined);

export function TipsterProvider({ children }: { children: ReactNode }) {
  const [slips, setSlips] = useState<Slip[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isTipsterLoggedIn, setIsTipsterLoggedIn] = useState(api.isTipsterLoggedIn());
  const [tipsterUser, setTipsterUser] = useState<TipsterUser | null>(api.getTipsterUser());

  // Tipster Auth
  const tipsterLogin = async (email: string, password: string): Promise<boolean> => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.tipsterLogin(email, password);
      setIsTipsterLoggedIn(true);
      setTipsterUser(data.tipster);
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const tipsterLogout = () => {
    api.tipsterLogout();
    setIsTipsterLoggedIn(false);
    setTipsterUser(null);
    setSlips([]);
  };

  // Fetch Slips
  const fetchSlips = useCallback(async () => {
    if (!isTipsterLoggedIn) return;
    try {
      setLoading(true);
      const data = await api.getTipsterSlips();
      setSlips(data.slips);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [isTipsterLoggedIn]);

  // Create Slip
  const createSlip = async (data: any): Promise<boolean> => {
    try {
      setLoading(true);
      await api.createSlip(data);
      await fetchSlips();
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Update Slip
  const updateSlip = async (data: any): Promise<boolean> => {
    try {
      setLoading(true);
      await api.updateSlip(data);
      await fetchSlips();
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Delete Slip
  const deleteSlip = async (id: string): Promise<boolean> => {
    try {
      setLoading(true);
      await api.deleteSlip(id);
      setSlips(prev => prev.filter(s => s.id !== id));
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Helpers
  const getSlipById = (id: string): Slip | undefined => {
    return slips.find(s => s.id === id);
  };

  // Auto-fetch on login
  useEffect(() => {
    if (isTipsterLoggedIn) {
      fetchSlips();
    }
  }, [isTipsterLoggedIn, fetchSlips]);

  return (
    <TipsterContext.Provider
      value={{
        slips,
        loading,
        error,
        isTipsterLoggedIn,
        tipsterUser,
        tipsterLogin,
        tipsterLogout,
        fetchSlips,
        createSlip,
        updateSlip,
        deleteSlip,
        getSlipById,
      }}
    >
      {children}
    </TipsterContext.Provider>
  );
}

export function useTipster() {
  const context = useContext(TipsterContext);
  if (context === undefined) {
    throw new Error('useTipster must be used within a TipsterProvider');
  }
  return context;
}
