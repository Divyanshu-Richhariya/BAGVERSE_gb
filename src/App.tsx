/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider, useCart } from './context/CartContext';
import { NotificationProvider, useNotification } from './context/NotificationContext';
import { Product } from './types';
import { api } from './services/api';

// Layout
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { BannerAlert } from './components/layout/BannerAlert';
import { CartDrawer } from './components/cart/CartDrawer';
import { AuthModal } from './components/auth/AuthModal';

// Home Views
import { HeroSection } from './components/home/HeroSection';
import { CategoryGrid } from './components/home/CategoryGrid';
import { B2BHighlightSection } from './components/home/B2BHighlightSection';
import { CustomBagBanner } from './components/home/CustomBagBanner';
import { WhyChooseGB } from './components/home/WhyChooseGB';
import { TestimonialsClients } from './components/home/TestimonialsClients';

// Product Views
import { ProductCard } from './components/products/ProductCard';
import { ProductFilter } from './components/products/ProductFilter';
import { ProductDetailPage } from './components/products/ProductDetailPage';

// Dedicated Module Pages
import { BulkOrderPage } from './components/b2b/BulkOrderPage';
import { CustomBagStudio } from './components/custom/CustomBagStudio';
import { CheckoutPage } from './components/checkout/CheckoutPage';
import { CustomerDashboard } from './components/dashboard/CustomerDashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AboutPage } from './components/pages/AboutPage';
import { ContactPage } from './components/pages/ContactPage';

import { Sparkles, ArrowRight, ShieldCheck, Search, Filter } from 'lucide-react';

export type AppView =
  | 'home'
  | 'products'
  | 'product-detail'
  | 'bulk'
  | 'custom-studio'
  | 'checkout'
  | 'customer-dashboard'
  | 'admin-dashboard'
  | 'about'
  | 'contact';

const MainAppContent: React.FC = () => {
  const { user, isB2B } = useAuth();
  const { openCart } = useCart();
  const { showToast } = useNotification();

  // Navigation State
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All Bags');
  const [selectedSort, setSelectedSort] = useState<string>('featured');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [targetOrderId, setTargetOrderId] = useState<string | undefined>(undefined);

  // Auth Modal State
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');

  // Product Data
  const [products, setProducts] = useState<Product[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);

  // Fetch initial products
  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, selectedSort, searchQuery]);

  const fetchProducts = async () => {
    setIsLoadingProducts(true);
    try {
      const res = await api.getProducts({
        category: selectedCategory !== 'All Bags' ? selectedCategory : undefined,
        search: searchQuery || undefined,
        sort: selectedSort as any,
      });
      setProducts(res.products);
      if (!searchQuery && selectedCategory === 'All Bags') {
        setFeaturedProducts(res.products.slice(0, 4));
      }
    } catch (err: any) {
      showToast('error', 'Failed to load bags', err.message);
    } finally {
      setIsLoadingProducts(false);
    }
  };

  // Quick navigation helpers
  const handleNavigateProduct = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentView('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentView('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateView = (view: string, params?: any) => {
    let targetView: AppView = 'home';
    const v = (view || '').toLowerCase().trim();

    if (v === 'products' || v === 'portfolio' || v === 'catalog' || v === 'catalogue') {
      targetView = 'products';
      if (params?.category) {
        setSelectedCategory(params.category);
      }
    } else if (v === 'bulk' || v === 'bulk-orders' || v === 'b2b') {
      targetView = 'bulk';
    } else if (v === 'custom-studio' || v === 'custom-bags' || v === 'custom' || v === 'studio') {
      targetView = 'custom-studio';
    } else if (v === 'checkout') {
      targetView = 'checkout';
    } else if (v === 'customer-dashboard' || v === 'dashboard' || v === 'orders' || v === 'quotes' || v === 'tracking') {
      targetView = 'customer-dashboard';
      if (params?.orderId) {
        setTargetOrderId(params.orderId);
      }
    } else if (v === 'admin' || v === 'admin-dashboard' || v === 'owner') {
      targetView = 'admin-dashboard';
    } else if (v === 'about' || v === 'heritage') {
      targetView = 'about';
    } else if (v === 'contact' || v === 'concierge' || v === 'support') {
      targetView = 'contact';
    } else if (v === 'product-detail' || v === 'product') {
      targetView = 'product-detail';
      if (params?.id || params?.productId) {
        setSelectedProductId(params.id || params.productId);
      }
    } else {
      targetView = 'home';
    }

    setCurrentView(targetView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateTracking = (orderId: string) => {
    setTargetOrderId(orderId);
    setCurrentView('customer-dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e5e5e5] flex flex-col font-sans antialiased selection:bg-[#c5a059] selection:text-black">
      {/* Top Promotional & B2B Bar */}
      <BannerAlert onNavigateBulk={() => handleNavigateView('bulk')} />

      {/* Main Global Navigation */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigateView}
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
        onOpenAuth={(tab) => {
          setAuthTab(tab);
          setIsAuthOpen(true);
        }}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (currentView !== 'products') setCurrentView('products');
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* VIEW 1: HOME */}
        {currentView === 'home' && (
          <div className="space-y-16 sm:space-y-24 pb-16">
            <HeroSection
              onNavigate={handleNavigateView}
              onShopNow={() => handleNavigateView('products')}
              onBulkInquiry={() => handleNavigateView('bulk')}
              onCustomDesign={() => handleNavigateView('custom-studio')}
            />

            {/* Category Grid Section */}
            <CategoryGrid onSelectCategory={handleSelectCategory} />

            {/* Featured Best-Sellers Carousel/Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[#c5a059] bg-[#141414] border border-[#c5a059]/40 text-[10px] font-bold px-3 py-1 uppercase tracking-[0.2em] mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Tested for 20KG Drop Impact</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-serif italic text-white tracking-tight">
                    Flagship Heavy-Duty Bags
                  </h2>
                  <p className="text-xs sm:text-sm text-[#888888] mt-1">
                    Engineered with 1000D Ballistic nylon, 42-stitch bar-tack reinforcement & genuine YKK zippers.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleNavigateView('products')}
                  className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-[#c5a059] hover:text-[#dfba73] transition-colors group cursor-pointer"
                >
                  <span>Explore Complete Catalogue</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {isLoadingProducts ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[1, 2, 3, 4].map((n) => (
                    <div key={n} className="h-80 bg-[#111111] border border-[#222222] animate-pulse" />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {(featuredProducts || []).map((prod) => (
                    <ProductCard
                      key={prod.id}
                      product={prod}
                      onViewDetails={handleNavigateProduct}
                      onQuickBulkInquiry={() => handleNavigateView('bulk')}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* B2B Institutional Highlight */}
            <B2BHighlightSection
              onNavigateBulk={() => handleNavigateView('bulk')}
              onNavigateCustom={() => handleNavigateView('custom-studio')}
            />

            {/* Custom Bag Studio CTA Banner */}
            <CustomBagBanner
              onNavigateCustom={() => handleNavigateView('custom-studio')}
              onOpenStudio={() => handleNavigateView('custom-studio')}
            />

            {/* Manufacturing Trust Signals */}
            <WhyChooseGB />

            {/* Client Testimonials */}
            <TestimonialsClients />
          </div>
        )}

        {/* VIEW 2: PRODUCTS CATALOGUE */}
        {currentView === 'products' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            {/* Header */}
            <div className="space-y-2 border-b border-[#1f1f1f] pb-6">
              <span className="text-[10px] font-bold text-[#c5a059] uppercase tracking-[0.2em] bg-[#111111] border border-[#c5a059]/40 px-3 py-1 inline-block">
                Industrial Catalogue
              </span>
              <h1 className="text-3xl sm:text-4xl font-serif italic text-white tracking-tight">
                {selectedCategory === 'All Bags' ? 'All Heavy-Duty Collections' : selectedCategory}
              </h1>
              <p className="text-xs sm:text-sm text-[#888888]">
                Direct factory supply with tiered bulk pricing slabs and custom logo embroidery options.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
              {/* Filters Sidebar */}
              <div className="lg:col-span-1">
                <ProductFilter
                  selectedCategory={selectedCategory}
                  onSelectCategory={setSelectedCategory}
                  selectedSort={selectedSort}
                  onSelectSort={setSelectedSort}
                  totalCount={products.length}
                />
              </div>

              {/* Products Grid */}
              <div className="lg:col-span-3">
                {isLoadingProducts ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <div key={n} className="h-84 bg-[#111111] border border-[#222222] animate-pulse" />
                    ))}
                  </div>
                ) : products.length === 0 ? (
                  <div className="bg-[#0d0d0d] p-16 text-center space-y-4 border border-[#222222]">
                    <Search className="w-12 h-12 text-[#444444] mx-auto" />
                    <h3 className="text-base font-serif italic font-bold text-white">No bags match your search criteria</h3>
                    <p className="text-xs text-[#888888] max-w-sm mx-auto">
                      Try adjusting your category filter or search keywords to find our bags.
                    </p>
                    <button
                      onClick={() => {
                        setSelectedCategory('All Bags');
                        setSearchQuery('');
                      }}
                      className="px-6 py-3 bg-[#c5a059] text-black text-[10px] font-bold uppercase tracking-widest cursor-pointer"
                    >
                      Reset All Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {(products || []).map((prod) => (
                      <ProductCard
                        key={prod.id}
                        product={prod}
                        onViewDetails={handleNavigateProduct}
                        onQuickBulkInquiry={() => handleNavigateView('bulk')}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: PRODUCT DETAIL PAGE */}
        {currentView === 'product-detail' && selectedProductId && (
          <ProductDetailPage
            productId={selectedProductId}
            onBack={() => handleNavigateView('products')}
            onNavigateBulk={() => handleNavigateView('bulk')}
            onNavigateStudio={() => handleNavigateView('custom-studio')}
            onInstantCheckout={() => handleNavigateView('checkout')}
            onRequestQuote={() => handleNavigateView('bulk')}
          />
        )}

        {/* VIEW 4: B2B BULK PORTAL & TIERED QUOTE GENERATOR */}
        {currentView === 'bulk' && (
          <BulkOrderPage onNavigateCatalogue={() => handleNavigateView('products')} />
        )}

        {/* VIEW 5: INTERACTIVE CUSTOM BAG STUDIO */}
        {currentView === 'custom-studio' && (
          <CustomBagStudio onNavigateBulk={() => handleNavigateView('bulk')} />
        )}

        {/* VIEW 6: CHECKOUT & RAZORPAY / PO GATEWAY */}
        {currentView === 'checkout' && (
          <CheckoutPage
            onBackToShopping={() => handleNavigateView('products')}
            onNavigateTracking={handleNavigateTracking}
          />
        )}

        {/* VIEW 7: CUSTOMER & INSTITUTIONAL PORTAL */}
        {currentView === 'customer-dashboard' && (
          <CustomerDashboard
            targetOrderId={targetOrderId}
            onNavigateCatalogue={() => handleNavigateView('products')}
          />
        )}

        {/* VIEW 8: OWNER & FACTORY COMMAND CENTER */}
        {currentView === 'admin-dashboard' && (
          <AdminDashboard onNavigateHome={() => handleNavigateView('home')} />
        )}

        {/* VIEW 9: ABOUT US & GURUGRAM PLANT */}
        {currentView === 'about' && (
          <AboutPage onNavigateBulk={() => handleNavigateView('bulk')} />
        )}

        {/* VIEW 10: CONTACT & FACTORY HELPLINE */}
        {currentView === 'contact' && <ContactPage />}
      </main>

      {/* Global Slide-Over Cart Drawer */}
      <CartDrawer
        onProceedCheckout={() => handleNavigateView('checkout')}
        onNavigateBulk={() => handleNavigateView('bulk')}
      />

      {/* Global Authentication Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        initialTab={authTab}
        onClose={() => setIsAuthOpen(false)}
      />

      {/* Global Corporate Footer */}
      <Footer
        onNavigate={handleNavigateView}
        onSelectCategory={handleSelectCategory}
      />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <CartProvider>
          <MainAppContent />
        </CartProvider>
      </NotificationProvider>
    </AuthProvider>
  );
}
