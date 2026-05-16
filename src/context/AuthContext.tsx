import React, { useEffect, useState, createContext, useContext } from 'react';
export type Role = 'admin_owner' | 'admin_tipster' | 'user';
export interface User {
  username: string;
  phone?: string;
  credits: number;
  role: Role;
  tipsterId?: string;
}
interface StoredUser {
  username: string;
  phone?: string;
  passwordHash: string;
  role: Role;
  credits: number;
}
interface AuthResult {
  success: boolean;
  error?: string;
}
interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  signIn: (username: string, password: string) => AuthResult;
  signUp: (username: string, phone: string, password: string) => AuthResult;
  logout: () => void;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);
const USERS_KEY = 'betkitaa_users_v1';
const SESSION_KEY = 'betkitaa_session_v1';
// Hardcoded admin credentials
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = '1961';
// Pre-seeded Tipster Admins (one per tipster)
export const TIPSTER_ADMINS = [
{
  username: 'elcapitano',
  password: 'capitano2026',
  tipsterId: '1'
},
{
  username: 'ninja',
  password: 'ninja2026',
  tipsterId: '2'
},
{
  username: 'mizzoh',
  password: 'mizzoh2026',
  tipsterId: '3'
},
{
  username: 'skilled',
  password: 'skilled2026',
  tipsterId: '4'
}];

function hashPassword(password: string): string {
  let hash = 0;
  const salt = 'betkitaa_salt_2026';
  const input = salt + password + salt;
  for (let i = 0; i < input.length; i++) {
    const chr = input.charCodeAt(i);
    hash = (hash << 5) - hash + chr;
    hash |= 0;
  }
  try {
    return btoa(input).split('').reverse().join('') + '_' + hash.toString(36);
  } catch {
    return hash.toString(36);
  }
}
function loadStoredUsers(): StoredUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
function saveStoredUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}
function loadSession(): User | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.username === 'string') {
      return parsed as User;
    }
    return null;
  } catch {
    return null;
  }
}
function saveSession(user: User | null) {
  if (user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(SESSION_KEY);
  }
}
export function AuthProvider({ children }: {children: ReactNode;}) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const session = loadSession();
    if (session) setUser(session);
    setIsLoading(false);
  }, []);
  const signUp = (
  username: string,
  phone: string,
  password: string)
  : AuthResult => {
    const u = username.trim();
    const p = password;
    if (!u || !phone.trim() || !p) {
      return {
        success: false,
        error: 'Please fill in all fields'
      };
    }
    if (u.length < 3) {
      return {
        success: false,
        error: 'Username must be at least 3 characters'
      };
    }
    if (p.length < 6) {
      return {
        success: false,
        error: 'Password must be at least 6 characters'
      };
    }
    if (
    u.toLowerCase() === ADMIN_USERNAME.toLowerCase() ||
    TIPSTER_ADMINS.some((t) => t.username.toLowerCase() === u.toLowerCase()))
    {
      return {
        success: false,
        error: 'This username is not available'
      };
    }
    const users = loadStoredUsers();
    if (users.some((x) => x.username.toLowerCase() === u.toLowerCase())) {
      return {
        success: false,
        error: 'Username already taken'
      };
    }
    const newUser: StoredUser = {
      username: u,
      phone: phone.trim(),
      passwordHash: hashPassword(p),
      role: 'user',
      credits: 5000
    };
    users.push(newUser);
    saveStoredUsers(users);
    const session: User = {
      username: newUser.username,
      phone: newUser.phone,
      credits: newUser.credits,
      role: 'user'
    };
    saveSession(session);
    setUser(session);
    return {
      success: true
    };
  };
  const signIn = (username: string, password: string): AuthResult => {
    const u = username.trim();
    const p = password;
    if (!u || !p) {
      return {
        success: false,
        error: 'Please fill in all fields'
      };
    }
    // 1. Admin Owner path
    if (u === ADMIN_USERNAME && p === ADMIN_PASSWORD) {
      const session: User = {
        username: ADMIN_USERNAME,
        credits: 0,
        role: 'admin_owner'
      };
      saveSession(session);
      setUser(session);
      return {
        success: true
      };
    }
    // 2. Tipster Admin path
    const tipsterAdmin = TIPSTER_ADMINS.find(
      (t) => t.username === u && t.password === p
    );
    if (tipsterAdmin) {
      const session: User = {
        username: tipsterAdmin.username,
        credits: 0,
        role: 'admin_tipster',
        tipsterId: tipsterAdmin.tipsterId
      };
      saveSession(session);
      setUser(session);
      return {
        success: true
      };
    }
    // 3. Regular user path
    const users = loadStoredUsers();
    const found = users.find(
      (x) => x.username.toLowerCase() === u.toLowerCase()
    );
    if (!found) {
      return {
        success: false,
        error: 'Account not found. Please sign up first.'
      };
    }
    if (found.passwordHash !== hashPassword(p)) {
      return {
        success: false,
        error: 'Incorrect password'
      };
    }
    const session: User = {
      username: found.username,
      phone: found.phone,
      credits: found.credits,
      role: 'user'
    };
    saveSession(session);
    setUser(session);
    return {
      success: true
    };
  };
  const logout = () => {
    saveSession(null);
    sessionStorage.removeItem('betkitaa_admin_gate_passed');
    setUser(null);
  };
  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        signIn,
        signUp,
        logout
      }}>
      
      {children}
    </AuthContext.Provider>);

}
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}