import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { X, Building2, User as UserIcon, Shield, Check, Sparkles, ArrowRight } from 'lucide-react';

interface AuthModalProps {
  isOpen?: boolean;
  initialTab?: 'login' | 'register';
  onClose?: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialTab,
  onClose,
}) => {
  const {
    isAuthModalOpen,
    closeAuthModal,
    authModalMode,
    authModalCustomerType,
    login,
    register,
    switchDemoAccount,
  } = useAuth();
  const { showToast } = useNotification();

  const showModal = isOpen !== undefined ? isOpen : isAuthModalOpen;
  const handleClose = onClose || closeAuthModal;

  const [mode, setMode] = useState<'login' | 'register'>(initialTab || authModalMode || 'login');
  const [customerType, setCustomerType] = useState<'B2C' | 'B2B'>(authModalCustomerType || 'B2C');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (initialTab) {
      setMode(initialTab);
    }
  }, [initialTab]);

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('password123');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [organizationName, setOrganizationName] = useState('');
  const [organizationType, setOrganizationType] = useState<string>('Coaching Institute');
  const [gstNumber, setGstNumber] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('Delhi');

  if (!showModal) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (mode === 'login') {
        await login(email);
        showToast('success', 'Welcome Back', 'Access credentials authenticated successfully.');
        handleClose();
      } else {
        await register({
          name,
          email,
          phone,
          password,
          customerType,
          organizationName: customerType === 'B2B' ? organizationName : undefined,
          organizationType: customerType === 'B2B' ? organizationType : undefined,
          gstNumber: customerType === 'B2B' ? gstNumber : undefined,
          address: {
            city,
            state,
            pincode: '110001',
          },
        });
        showToast('success', 'Account Created', `Welcome to GB Pvt. Limited as a ${customerType} partner.`);
        handleClose();
      }
    } catch (err: any) {
      showToast('error', 'Authentication Error', err.message || 'Please check your details');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickDemo = async (type: 'SUPER_ADMIN' | 'B2C' | 'B2B_COACHING' | 'B2B_SCHOOL') => {
    setIsLoading(true);
    try {
      await switchDemoAccount(type);
      showToast('success', 'Demo Profile Active', `Switched session to ${type.replace('_', ' ')}`);
      handleClose();
    } catch (err: any) {
      showToast('error', 'Failed', err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-lg bg-[#0d0d0d] text-[#e5e5e5] border border-[#222222] shadow-2xl overflow-hidden my-8">
        {/* Top Header */}
        <div className="bg-[#080808] text-white p-6 relative border-b border-[#222222]">
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 p-1.5 text-[#888888] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-2">
            <span className="bg-[#141414] border border-[#c5a059]/40 text-[#c5a059] text-[9px] font-bold px-2 py-0.5 tracking-[0.2em] uppercase">
              GB Pvt. Ltd.
            </span>
            <span className="text-[10px] text-[#888888] uppercase tracking-wider">Official Portal</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-serif italic text-white tracking-tight">
            {mode === 'login' ? 'Authentication Gate' : 'Corporate Registration'}
          </h2>
          <p className="text-xs text-[#888888] mt-1">
            Direct access to institutional procurement, bespoke prototypes & factory line tracking.
          </p>

          {/* Quick Demo Switcher Bar */}
          <div className="mt-4 pt-3 border-t border-[#1f1f1f]">
            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[#c5a059] font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Instant 1-Click Demo Profiles:</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <button
                type="button"
                onClick={() => handleQuickDemo('SUPER_ADMIN')}
                className="px-2 py-2 bg-[#141414] hover:bg-[#c5a059] hover:text-black rounded-none text-[#cccccc] font-medium transition-all text-center border border-[#222222] hover:border-[#c5a059] flex flex-col items-center cursor-pointer group"
              >
                <Shield className="w-3.5 h-3.5 mb-1 text-[#c5a059] group-hover:text-black" />
                <span className="text-[10px] uppercase font-bold tracking-wider">Admin</span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemo('B2C')}
                className="px-2 py-2 bg-[#141414] hover:bg-[#c5a059] hover:text-black rounded-none text-[#cccccc] font-medium transition-all text-center border border-[#222222] hover:border-[#c5a059] flex flex-col items-center cursor-pointer group"
              >
                <UserIcon className="w-3.5 h-3.5 mb-1 text-[#c5a059] group-hover:text-black" />
                <span className="text-[10px] uppercase font-bold tracking-wider">B2C Client</span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemo('B2B_COACHING')}
                className="px-2 py-2 bg-[#141414] hover:bg-[#c5a059] hover:text-black rounded-none text-[#cccccc] font-medium transition-all text-center border border-[#222222] hover:border-[#c5a059] flex flex-col items-center cursor-pointer group"
              >
                <Building2 className="w-3.5 h-3.5 mb-1 text-[#c5a059] group-hover:text-black" />
                <span className="text-[10px] uppercase font-bold tracking-wider">Allen Inst.</span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemo('B2B_SCHOOL')}
                className="px-2 py-2 bg-[#141414] hover:bg-[#c5a059] hover:text-black rounded-none text-[#cccccc] font-medium transition-all text-center border border-[#222222] hover:border-[#c5a059] flex flex-col items-center cursor-pointer group"
              >
                <Building2 className="w-3.5 h-3.5 mb-1 text-[#c5a059] group-hover:text-black" />
                <span className="text-[10px] uppercase font-bold tracking-wider">DPS School</span>
              </button>
            </div>
          </div>
        </div>

        {/* Customer Type Selector */}
        <div className="p-6">
          <div className="flex bg-[#111111] p-1 border border-[#222222] mb-6">
            <button
              type="button"
              onClick={() => setCustomerType('B2C')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 text-[10px] uppercase font-bold tracking-wider transition-all cursor-pointer ${
                customerType === 'B2C'
                  ? 'bg-[#1c1c1c] text-[#c5a059] border border-[#c5a059]/40'
                  : 'text-[#888888] hover:text-white'
              }`}
            >
              <UserIcon className="w-3.5 h-3.5" />
              <span>Individual (B2C)</span>
            </button>
            <button
              type="button"
              onClick={() => setCustomerType('B2B')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 text-[10px] uppercase font-bold tracking-wider transition-all cursor-pointer ${
                customerType === 'B2B'
                  ? 'bg-[#1c1c1c] text-[#c5a059] border border-[#c5a059]/40'
                  : 'text-[#888888] hover:text-white'
              }`}
            >
              <Building2 className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Institutional / Bulk (B2B)</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-[0.15em] mb-1">
                    {customerType === 'B2B' ? 'Authorized Contact Person Name *' : 'Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={customerType === 'B2B' ? 'Dr. Vivek Agrawal' : 'Rahul Sharma'}
                    className="w-full px-3.5 py-2.5 text-xs bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                  />
                </div>

                {customerType === 'B2B' && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-[0.15em] mb-1">
                          Organization / Institute *
                        </label>
                        <input
                          type="text"
                          required
                          value={organizationName}
                          onChange={(e) => setOrganizationName(e.target.value)}
                          placeholder="e.g. Allen Career Institute"
                          className="w-full px-3.5 py-2.5 text-xs bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-[0.15em] mb-1">
                          Entity Type
                        </label>
                        <select
                          value={organizationType}
                          onChange={(e) => setOrganizationType(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-xs bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                        >
                          <option>Coaching Institute</option>
                          <option>School</option>
                          <option>College/University</option>
                          <option>Corporate</option>
                          <option>NGO</option>
                          <option>Retailer/Distributor</option>
                          <option>Event/Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-[0.15em] mb-1">
                          GSTIN (For 18% Tax Credit)
                        </label>
                        <input
                          type="text"
                          value={gstNumber}
                          onChange={(e) => setGstNumber(e.target.value)}
                          placeholder="08AAACA5432B1Z3"
                          className="w-full px-3.5 py-2.5 text-xs bg-[#141414] border border-[#2a2a2a] text-white uppercase focus:outline-none focus:border-[#c5a059]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-[0.15em] mb-1">
                          Campus City & State
                        </label>
                        <input
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="Kota, Rajasthan"
                          className="w-full px-3.5 py-2.5 text-xs bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                        />
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-[0.15em] mb-1">
                    Mobile Number (WhatsApp Notifications) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 text-xs bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-[0.15em] mb-1">
                {customerType === 'B2B' ? 'Institutional Email Address *' : 'Email Address *'}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={
                  customerType === 'B2B'
                    ? 'procurement@institute.edu.in'
                    : 'your.name@gmail.com'
                }
                className="w-full px-3.5 py-2.5 text-xs bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-[0.15em] mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 text-xs bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 px-4 bg-[#c5a059] hover:bg-[#dfba73] text-black font-bold text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-md"
            >
              {isLoading ? (
                'Authenticating...'
              ) : mode === 'login' ? (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>Register {customerType} Account</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Toggle Login / Register */}
          <div className="mt-6 text-center text-xs text-[#888888] border-t border-[#1f1f1f] pt-4">
            {mode === 'login' ? (
              <p>
                Don't have an institutional account yet?{' '}
                <button
                  type="button"
                  onClick={() => setMode('register')}
                  className="font-bold text-[#c5a059] hover:underline cursor-pointer ml-1"
                >
                  Create Account
                </button>
              </p>
            ) : (
              <p>
                Already have credentials?{' '}
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="font-bold text-[#c5a059] hover:underline cursor-pointer ml-1"
                >
                  Sign In
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
