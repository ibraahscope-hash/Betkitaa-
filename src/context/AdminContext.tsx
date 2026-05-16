import React, { useState, createContext, useContext, useEffect, useCallback, ReactNode } from 'react';
import { api } from '../services/api';

interface Tipster {
  id: string;
  name: string;
  username: string;
  avatar: string | null;
  bio: string | null;
  win_rate: number;
  followers: number;
  verified: boolean;
  status: string;
  total_slips?: number;
  won_slips?: number;
  last_results?: string[];
}

interface Betslip {
  id: string;
  tipster_id: string;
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
  tipster_name?: string;
  tipster_username?: string;
  tipster_avatar?: string;
  tipster_verified?: boolean;
  selections?: any[];
}

interface Stats {
  tipsters: number;
  betslips: number;
  users: number;
  purchases: number;
  revenue: number;
  slipsByStatus: Record<string, number>;
  winStats: { won: number; lost: number; pending: number };
}

interface AdminContextType {
  // State
  tipsters: Tipster[];
  betslips: Betslip[];
  stats: Stats | null;
  loading: boolean;
  error: string | null;
  
  // Auth
  isAdminLoggedIn: boolean;
  adminUser: any;
  adminLogin: (email: string, password: string) => Promise<boolean>;
  adminLogout: () => void;
  
  // Tipsters
  fetchTipsters: () => Promise<void>;
  createTipster: (data: any) => Promise<boolean>;
  updateTipster: (id: string, data: any) => Promise<boolean>;
  deleteTipster: (id: string) => Promise<boolean>;
  
  // Betslips
  fetchBetslips: () => Promise<void>;
  updateBetslipStatus: (id: string, status: string) => Promise<boolean>;
  deleteBetslip: (id: string) => Promise<boolean>;
  
  // Stats
  fetchStats: () => Promise<void>;
  
  // Helpers
  getTipsterEarnings: (id: string) => number;
  getDashboardStats: () => any;
  getTipsterSlips: (tipsterId: string) => Betslip[];
  
  // Refresh
  refreshAll: () => Promise<void>;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [tipsters, setTipsters] = useState<Tipster[]>([]);
  const [betslips, setBetslips] = useState<Betslip[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(api.isAdminLoggedIn());
  const [adminUser, setAdminUser] = useState(api.getAdminUser());

  // Admin Auth
  const adminLogin = async (email: string, password: string): Promise<boolean> => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.adminLogin(email, password);
      setIsAdminLoggedIn(true);
      setAdminUser(data.admin);
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const adminLogout = () => {
    api.adminLogout();
    setIsAdminLoggedIn(false);
    setAdminUser(null);
    setTipsters([]);
    setBetslips([]);
    setStats(null);
  };

  // Fetch Tipsters
  const fetchTipsters = useCallback(async () => {
    if (!isAdminLoggedIn) return;
    try {
      setLoading(true);
      const data = await api.getAdminTipsters();
      setTipsters(data.tipsters);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [isAdminLoggedIn]);

  // Create Tipster
  const createTipster = async (data: any): Promise<boolean> => {
    try {
      setLoading(true);
      await api.createTipster(data);
      await fetchTipsters();
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Update Tipster
  const updateTipster = async (id: string, data: any): Promise<boolean> => {
    try {
      setLoading(true);
      await api.updateTipster({ id, ...data });
      await fetchTipsters();
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Delete Tipster
  const deleteTipster = async (id: string): Promise<boolean> => {
    try {
      setLoading(true);
      await api.deleteTipster(id);
      setTipsters(prev => prev.filter(t => t.id !== id));
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Fetch Betslips
  const fetchBetslips = useCallback(async () => {
    if (!isAdminLoggedIn) return;
    try {
      setLoading(true);
      const data = await api.getAdminBetslips();
      setBetslips(data.betslips);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [isAdminLoggedIn]);

  // Update Betslip Status
  const updateBetslipStatus = async (id: string, status: string): Promise<boolean> => {
    try {
      setLoading(true);
      await api.updateBetslipStatus(id, status);
      await fetchBetslips();
      await fetchTipsters(); // Refresh win rates
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Delete Betslip
  const deleteBetslip = async (id: string): Promise<boolean> => {
    try {
      setLoading(true);
      await api.deleteBetslip(id);
      setBetslips(prev => prev.filter(b => b.id !== id));
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Fetch Stats
  const fetchStats = useCallback(async () => {
    if (!isAdminLoggedIn) return;
    try {
      const data = await api.getAdminStats();
      setStats(data.stats);
    } catch (err: any) {
      setError(err.message);
    }
  }, [isAdminLoggedIn]);

  // Refresh All
  const refreshAll = async () => {
    await Promise.all([fetchTipsters(), fetchBetslips(), fetchStats()]);
  };

  // Helpers
  const getTipsterEarnings = (id: string): number => {
    // This would come from purchases in real implementation
    return 0;
  };

  const getDashboardStats = () => {
    return {
      totalTipsters: stats?.tipsters || tipsters.length,
      totalBetslips: stats?.betslips || betslips.length,
      totalRevenue: stats?.revenue || 0,
      totalUsers: stats?.users || 0,
    };
  };

  const getTipsterSlips = (tipsterId: string): Betslip[] => {
    return betslips.filter(b => b.tipster_id === tipsterId);
  };

  // Auto-fetch on login
  useEffect(() => {
    if (isAdminLoggedIn) {
      refreshAll();
    }
  }, [isAdminLoggedIn]);

  return (
    <AdminContext.Provider
      value={{
        tipsters,
        betslips,
        stats,
        loading,
        error,
        isAdminLoggedIn,
        adminUser,
        adminLogin,
        adminLogout,
        fetchTipsters,
        createTipster,
        updateTipster,
        deleteTipster,
        fetchBetslips,
        updateBetslipStatus,
        deleteBetslip,
        fetchStats,
        getTipsterEarnings,
        getDashboardStats,
        getTipsterSlips,
        refreshAll,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
}
