import { neon } from '@neondatabase/serverless';

export const sql = neon(process.env.DATABASE_URL!);

export type Tipster = {
  id: string;
  user_id: string | null;
  name: string;
  username: string;
  avatar: string | null;
  bio: string | null;
  win_rate: number;
  followers: number;
  verified: boolean;
  status: string;
  created_at: string;
  updated_at: string;
};

export type TipsterResult = {
  id: string;
  tipster_id: string;
  result: 'W' | 'L';
  created_at: string;
};

export type Betslip = {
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
  updated_at: string;
};

export type BetslipSelection = {
  id: string;
  betslip_id: string;
  match_name: string;
  league: string | null;
  prediction: string;
  odds: number;
  match_time: string | null;
  result: 'pending' | 'won' | 'lost' | 'void';
  created_at: string;
};

export type AdminUser = {
  id: string;
  email: string;
  password_hash: string;
  name: string;
  role: 'super_admin' | 'admin' | 'moderator';
  status: string;
  created_at: string;
  updated_at: string;
};

export type TipsterAccount = {
  id: string;
  tipster_id: string;
  email: string;
  password_hash: string;
  status: string;
  created_at: string;
  updated_at: string;
};

export type Purchase = {
  id: string;
  user_id: string;
  betslip_id: string;
  amount: number;
  payment_method: string;
  payment_reference: string | null;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  created_at: string;
};
