import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import {
  ShoppingBag,
  Search,
  User as UserIcon,
  Building2,
  Heart,
  Menu,
  X,
  Shield,
  Layers,
  Sparkles,
  ChevronDown,
  PhoneCall,
  Clock,
  Package,
  FileText,
  Palette,
  CheckCircle2,
} from 'lucide-react';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string, params?: any) => void;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
  selectedCategory?: string;
  onSelectCategory?: (cat: string) => void;
  onOpenAuth?: (tab: 'login' | 'register') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  searchQuery = '',
  onSearchChange = (_q: string) => {},
  selectedCategory = 'All Bags',
  onSelectCategory = (_cat: string) => {},
  onOpenAuth,
}) => {
  const { user, organization, isAuthenticated, isAdmin, isB2B, openAuthModal, logout, switchDemoAccount } =
    useAuth();
  const { totalItemsCount, wishlist, openCart } = useCart();

  const handleAuth = (tab: 'login' | 'register') => {
    if (onOpenAuth) onOpenAuth(tab);
    else openAuthModal(tab);
  };

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false);

  const categories = [
    { id: 'cat-backpacks', name: 'Backpacks' },
    { id: 'cat-school', name: 'School Bags' },
    { id: 'cat-college', name: 'College & Coaching Bags' },
    { id: 'cat-laptop', name: 'Laptop & Office Bags' },
    { id: 'cat-travel', name: 'Travel & Duffle Bags' },
    { id: 'cat-sling', name: 'Sling Bags' },
    { id: 'cat-custom', name: 'Customized & Corporate Bags' },
    { id: 'cat-promotional', name: 'Promotional & Tote Bags' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#222222] shadow-2xl">
      {/* Top micro bar for corporate trust */}
      <div className="bg-[#050505] text-[#888888] text-[10px] uppercase tracking-widest px-4 py-1.5 border-b border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5 text-[#e5e5e5]">
              <PhoneCall className="w-3 h-3 text-[#c5a059]" />
              <span>Direct Factory Sales: +91 98765 43210</span>
            </span>
            <span className="hidden sm:flex items-center gap-1.5 text-[#666666]">
              <Clock className="w-3 h-3 text-[#555555]" />
              <span>Mon-Sat: 9:00 AM - 7:00 PM IST</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Quick Demo Switcher helper */}
            <div className="hidden lg:flex items-center gap-1.5 text-[10px]">
              <span className="text-[#666666]">Profile:</span>
              <button
                type="button"
                onClick={() => switchDemoAccount('SUPER_ADMIN')}
                className={`px-2 py-0.5 rounded text-[9px] uppercase tracking-wider font-semibold transition-colors cursor-pointer ${
                  user?.role === 'SUPER_ADMIN'
                    ? 'bg-[#c5a059] text-black font-bold'
                    : 'text-[#888888] hover:text-white bg-[#141414] border border-[#222222]'
                }`}
              >
                👑 Owner
              </button>
              <button
                type="button"
                onClick={() => switchDemoAccount('B2C')}
                className={`px-2 py-0.5 rounded text-[9px] uppercase tracking-wider font-semibold transition-colors cursor-pointer ${
                  user?.role === 'B2C_CUSTOMER'
                    ? 'bg-[#c5a059] text-black font-bold'
                    : 'text-[#888888] hover:text-white bg-[#141414] border border-[#222222]'
                }`}
              >
                👤 B2C
              </button>
              <button
                type="button"
                onClick={() => switchDemoAccount('B2B_COACHING')}
                className={`px-2 py-0.5 rounded text-[9px] uppercase tracking-wider font-semibold transition-colors cursor-pointer ${
                  organization?.type === 'Coaching Institute'
                    ? 'bg-[#c5a059] text-black font-bold'
                    : 'text-[#888888] hover:text-white bg-[#141414] border border-[#222222]'
                }`}
              >
                🎓 Allen B2B
              </button>
            </div>

            {isAdmin && (
              <button
                type="button"
                onClick={() => onNavigate('admin-dashboard')}
                className="bg-[#c5a059] hover:bg-[#dfba73] text-black font-bold px-2.5 py-0.5 text-[9px] uppercase tracking-wider flex items-center gap-1 transition-colors cursor-pointer"
              >
                <Shield className="w-3 h-3" />
                <span>Admin Suite</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 text-left group cursor-pointer"
            >
              <div className="w-9 h-9 border border-[#c5a059] bg-[#111111] flex items-center justify-center group-hover:border-[#dfba73] transition-colors">
                <span className="text-[#c5a059] font-serif text-xl italic font-bold">GB</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif italic font-bold text-lg sm:text-xl tracking-tight text-white leading-none">
                  GB Pvt. Limited
                </span>
                <span className="text-[9px] font-bold text-[#c5a059] tracking-[0.25em] uppercase mt-0.5">
                  Bespoke & Industrial Luggage
                </span>
              </div>
            </button>

            {/* Role Badge Indicator */}
            {isB2B && (
              <span className="hidden md:inline-flex items-center gap-1.5 bg-[#141414] text-[#c5a059] text-[10px] font-semibold px-2.5 py-0.5 border border-[#c5a059]/40 uppercase tracking-wider">
                <Building2 className="w-3 h-3 text-[#c5a059]" />
                <span>Org: {organization?.name || user?.organizationName || 'Bulk Partner'}</span>
              </span>
            )}
          </div>

          {/* Search Bar (Desktop) */}
          <div className="hidden md:flex flex-1 max-w-md mx-4">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  if (currentView !== 'products') {
                    onNavigate('products');
                  }
                }}
                placeholder="Search catalog by name, SKU, material..."
                className="w-full pl-9 pr-4 py-2 text-xs bg-[#111111] hover:bg-[#161616] focus:bg-[#141414] text-[#e5e5e5] placeholder-[#555555] border border-[#222222] focus:border-[#c5a059] focus:outline-none transition-all"
              />
              <Search className="w-4 h-4 text-[#666666] absolute left-3 top-2.5" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-2 text-[#888888] hover:text-white text-xs uppercase tracking-wider cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-[11px] uppercase tracking-widest font-semibold text-[#888888]">
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className={`hover:text-white transition-colors py-1 cursor-pointer ${
                currentView === 'products' ? 'text-[#c5a059] font-bold border-b border-[#c5a059]' : ''
              }`}
            >
              Portfolio
            </button>

            <button
              type="button"
              onClick={() => onNavigate('bulk')}
              className={`flex items-center gap-1.5 hover:text-white transition-colors py-1 cursor-pointer ${
                currentView === 'bulk' ? 'text-[#c5a059] font-bold border-b border-[#c5a059]' : ''
              }`}
            >
              <Building2 className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Bulk / B2B</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('custom-studio')}
              className={`flex items-center gap-1.5 hover:text-white transition-colors py-1 cursor-pointer ${
                currentView === 'custom-studio' ? 'text-[#c5a059] font-bold border-b border-[#c5a059]' : ''
              }`}
            >
              <Palette className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Custom Studio</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('about')}
              className={`hover:text-white transition-colors py-1 cursor-pointer ${
                currentView === 'about' ? 'text-[#c5a059] font-bold border-b border-[#c5a059]' : ''
              }`}
            >
              Heritage
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className={`hover:text-white transition-colors py-1 cursor-pointer ${
                currentView === 'contact' ? 'text-[#c5a059] font-bold border-b border-[#c5a059]' : ''
              }`}
            >
              Concierge
            </button>
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Wishlist */}
            <button
              type="button"
              onClick={() => onNavigate('products', { filter: 'wishlist' })}
              className="relative p-2 text-[#888888] hover:text-[#c5a059] hover:bg-[#141414] border border-transparent hover:border-[#222222] transition-colors cursor-pointer"
              title="Saved Wishlist"
            >
              <Heart className="w-4 h-4" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#c5a059] text-black text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              type="button"
              onClick={openCart}
              className="relative flex items-center gap-2 px-3 py-2 bg-[#111111] hover:bg-[#161616] border border-[#333333] hover:border-[#c5a059] text-[#e5e5e5] transition-all cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-[#c5a059]" />
              <span className="hidden sm:inline text-[11px] uppercase tracking-wider font-semibold">Cart</span>
              {totalItemsCount > 0 && (
                <span className="bg-[#c5a059] text-black font-black text-[10px] px-1.5 py-0.2 min-w-4 text-center">
                  {totalItemsCount}
                </span>
              )}
            </button>

            {/* User Account / Profile Dropdown */}
            <div className="relative">
              {isAuthenticated ? (
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-[#141414] hover:bg-[#1a1a1a] text-[#e5e5e5] text-xs border border-[#333333] hover:border-[#c5a059] transition-colors cursor-pointer"
                  >
                    <div className="w-5 h-5 bg-[#0a0a0a] border border-[#c5a059] text-[#c5a059] flex items-center justify-center font-serif italic text-xs font-bold">
                      {user?.name?.charAt(0) || 'U'}
                    </div>
                    <span className="hidden md:inline max-w-24 truncate text-[11px] font-semibold">{user?.name?.split(' ')[0]}</span>
                    <ChevronDown className="w-3 h-3 text-[#666666]" />
                  </button>

                  {/* Dropdown Menu */}
                  {isProfileDropdownOpen && (
                    <div
                      className="absolute right-0 mt-2 w-64 bg-[#0d0d0d] border border-[#222222] shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-100"
                      onClick={() => setIsProfileDropdownOpen(false)}
                    >
                      <div className="px-3 py-2 border-b border-[#222222]">
                        <p className="font-serif italic font-bold text-sm text-white truncate">{user?.name}</p>
                        <p className="text-[10px] text-[#888888] truncate">{user?.email}</p>
                        <span className="inline-block mt-1.5 bg-[#141414] border border-[#333333] text-[#c5a059] text-[9px] uppercase tracking-wider px-2 py-0.5">
                          {user?.role === 'SUPER_ADMIN'
                            ? '👑 Super Admin / Owner'
                            : user?.role === 'B2B_CUSTOMER'
                            ? `🎓 B2B: ${user?.organizationName || 'Organization'}`
                            : '👤 Retail Customer'}
                        </span>
                      </div>

                      <div className="py-1">
                        <button
                          type="button"
                          onClick={() => onNavigate('customer-dashboard')}
                          className="w-full text-left px-3 py-2 text-[11px] uppercase tracking-wider font-semibold text-[#888888] hover:text-white hover:bg-[#141414] flex items-center gap-2 cursor-pointer"
                        >
                          <Package className="w-4 h-4 text-[#c5a059]" />
                          <span>Orders & Tracking</span>
                        </button>

                        {isB2B && (
                          <button
                            type="button"
                            onClick={() => onNavigate('customer-dashboard', { tab: 'quotes' })}
                            className="w-full text-left px-3 py-2 text-[11px] uppercase tracking-wider font-semibold text-[#888888] hover:text-white hover:bg-[#141414] flex items-center gap-2 cursor-pointer"
                          >
                            <FileText className="w-4 h-4 text-[#c5a059]" />
                            <span>Bulk Quotations</span>
                          </button>
                        )}

                        {isAdmin && (
                          <button
                            type="button"
                            onClick={() => onNavigate('admin-dashboard')}
                            className="w-full text-left px-3 py-2 text-[11px] uppercase tracking-wider font-bold text-[#c5a059] bg-[#141414] hover:bg-[#1a1a1a] border border-[#c5a059]/30 flex items-center gap-2 cursor-pointer mt-1"
                          >
                            <Shield className="w-4 h-4 text-[#c5a059]" />
                            <span>Owner Admin Center</span>
                          </button>
                        )}
                      </div>

                      <div className="border-t border-[#222222] pt-1">
                        <button
                          type="button"
                          onClick={logout}
                          className="w-full text-left px-3 py-2 text-[11px] uppercase tracking-wider text-rose-400 hover:bg-rose-950/40 cursor-pointer"
                        >
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => handleAuth('login')}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#c5a059] hover:bg-[#dfba73] text-black font-semibold text-[10px] uppercase tracking-widest transition-colors cursor-pointer"
                >
                  <UserIcon className="w-3.5 h-3.5 text-black" />
                  <span className="hidden sm:inline">Sign In</span>
                </button>
              )}
            </div>

            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-[#888888] hover:text-white cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden pb-3">
          <div className="relative w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (currentView !== 'products') onNavigate('products');
              }}
              placeholder="Search catalog, SKU, bags..."
              className="w-full pl-9 pr-4 py-2 text-xs bg-[#111111] text-[#e5e5e5] placeholder-[#555555] border border-[#222222] focus:border-[#c5a059] focus:outline-none"
            />
            <Search className="w-4 h-4 text-[#666666] absolute left-3 top-2.5" />
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#0d0d0d] border-b border-[#222222] px-4 pt-2 pb-6 space-y-3">
          <nav className="grid grid-cols-2 gap-2 text-[11px] uppercase tracking-wider font-semibold">
            <button
              type="button"
              onClick={() => {
                onNavigate('products');
                setIsMobileMenuOpen(false);
              }}
              className="p-3 bg-[#141414] border border-[#222222] text-[#e5e5e5] text-left hover:border-[#c5a059] cursor-pointer"
            >
              All Bags
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('bulk');
                setIsMobileMenuOpen(false);
              }}
              className="p-3 bg-[#141414] border border-[#c5a059]/40 text-[#c5a059] text-left font-bold cursor-pointer"
            >
              B2B Bulk Orders
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('custom-studio');
                setIsMobileMenuOpen(false);
              }}
              className="p-3 bg-[#141414] border border-[#222222] text-[#e5e5e5] text-left font-bold hover:border-[#c5a059] cursor-pointer"
            >
              Custom Studio
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('customer-dashboard');
                setIsMobileMenuOpen(false);
              }}
              className="p-3 bg-[#141414] border border-[#222222] text-[#e5e5e5] text-left hover:border-[#c5a059] cursor-pointer"
            >
              Track Orders
            </button>
          </nav>

          {isAdmin && (
            <button
              type="button"
              onClick={() => {
                onNavigate('admin-dashboard');
                setIsMobileMenuOpen(false);
              }}
              className="w-full py-2.5 px-4 bg-[#c5a059] hover:bg-[#dfba73] text-black font-bold uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Shield className="w-4 h-4" />
              <span>Open Owner Admin Center</span>
            </button>
          )}
        </div>
      )}
    </header>
  );
};
