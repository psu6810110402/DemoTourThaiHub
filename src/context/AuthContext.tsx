import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User } from '../types';

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => void;
  register: (name: string, email: string, phone: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('tourhub_user');
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const login = (email: string, _password: string) => {
    const newUser: User = { id: 'user-' + Date.now(), name: email.split('@')[0], email, phone: '', role: 'CUSTOMER' };
    setUser(newUser);
    localStorage.setItem('tourhub_user', JSON.stringify(newUser));
  };

  const register = (name: string, email: string, phone: string) => {
    const newUser: User = { id: 'user-' + Date.now(), name, email, phone, role: 'CUSTOMER' };
    setUser(newUser);
    localStorage.setItem('tourhub_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('tourhub_user');
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
