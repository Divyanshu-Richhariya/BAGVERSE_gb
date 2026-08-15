import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Organization } from '../types';
import { api } from '../services/api';

interface AuthContextType {
  user: User | null;
  organization: Organization | null;
  token: string | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isB2B: boolean;
  login: (email: string, role?: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
  updateUserProfile: (profileData: any) => Promise<void>;
  switchDemoAccount: (type: 'SUPER_ADMIN' | 'B2C' | 'B2B_COACHING' | 'B2B_SCHOOL' | 'GUEST') => Promise<void>;
  isAuthModalOpen: boolean;
  authModalMode: 'login' | 'register';
  authModalCustomerType: 'B2C' | 'B2B';
  openAuthModal: (mode?: 'login' | 'register', customerType?: 'B2C' | 'B2B') => void;
  closeAuthModal: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [organization, setOrganization] = useState<Organization | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');
  const [authModalCustomerType, setAuthModalCustomerType] = useState<'B2C' | 'B2B'>('B2C');

  useEffect(() => {
    // Load persisted auth from localStorage
    const savedUser = localStorage.getItem('gb_user');
    const savedToken = localStorage.getItem('gb_token');
    const savedOrg = localStorage.getItem('gb_org');

    if (savedUser && savedToken) {
      try {
        setUser(JSON.parse(savedUser));
        setToken(savedToken);
        if (savedOrg) {
          setOrganization(JSON.parse(savedOrg));
        }
      } catch (e) {
        console.error('Failed to parse saved user', e);
      }
    } else {
      // Default to Rahul Sharma (B2C) for immediate rich exploration if no session
      switchDemoAccount('B2C');
    }
  }, []);

  const login = async (email: string, role?: string) => {
    const res = await api.login(email, role);
    setUser(res.user);
    setToken(res.token);
    setOrganization(res.organization || null);

    localStorage.setItem('gb_user', JSON.stringify(res.user));
    localStorage.setItem('gb_token', res.token);
    if (res.organization) {
      localStorage.setItem('gb_org', JSON.stringify(res.organization));
    } else {
      localStorage.removeItem('gb_org');
    }
    setIsAuthModalOpen(false);
  };

  const register = async (formData: any) => {
    const res = await api.register(formData);
    setUser(res.user);
    setToken(res.token);

    localStorage.setItem('gb_user', JSON.stringify(res.user));
    localStorage.setItem('gb_token', res.token);
    setIsAuthModalOpen(false);
  };

  const logout = () => {
    setUser(null);
    setOrganization(null);
    setToken(null);
    localStorage.removeItem('gb_user');
    localStorage.removeItem('gb_token');
    localStorage.removeItem('gb_org');
  };

  const updateUserProfile = async (profileData: any) => {
    if (!user) return;
    const res = await api.updateProfile(user.id, profileData);
    if (res.success && res.user) {
      setUser(res.user);
      localStorage.setItem('gb_user', JSON.stringify(res.user));
    }
  };

  const switchDemoAccount = async (type: 'SUPER_ADMIN' | 'B2C' | 'B2B_COACHING' | 'B2B_SCHOOL' | 'GUEST') => {
    if (type === 'SUPER_ADMIN') {
      await login('admin@gbpvt.com');
    } else if (type === 'B2C') {
      await login('rahul.sharma@gmail.com');
    } else if (type === 'B2B_COACHING') {
      await login('admissions@allen-coaching.edu.in');
    } else if (type === 'B2B_SCHOOL') {
      await login('purchase@dps-school.edu.in');
    } else if (type === 'GUEST') {
      logout();
    }
  };

  const openAuthModal = (mode: 'login' | 'register' = 'login', customerType: 'B2C' | 'B2B' = 'B2C') => {
    setAuthModalMode(mode);
    setAuthModalCustomerType(customerType);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const isAdmin = user?.role === 'SUPER_ADMIN' || user?.role === 'ADMIN';
  const isB2B = user?.role === 'B2B_CUSTOMER';

  return (
    <AuthContext.Provider
      value={{
        user,
        organization,
        token,
        isAuthenticated: !!user,
        isAdmin,
        isB2B,
        login,
        register,
        logout,
        updateUserProfile,
        switchDemoAccount,
        isAuthModalOpen,
        authModalMode,
        authModalCustomerType,
        openAuthModal,
        closeAuthModal,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
