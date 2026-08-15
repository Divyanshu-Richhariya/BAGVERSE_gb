import React, { useState, useEffect } from 'react';
import { Product, Order, Quotation, SupportTicket } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { api } from '../../services/api';
import {
  Shield,
  BarChart3,
  TrendingUp,
  Package,
  FileText,
  Users,
  AlertTriangle,
  CheckCircle,
  Clock,
  Plus,
  Edit2,
  Trash2,
  Truck,
  Check,
  X,
  Building2,
  Layers,
  Sparkles,
  ArrowRight,
  Filter,
} from 'lucide-react';

export const AdminDashboard: React.FC<{ onNavigateHome: () => void }> = ({ onNavigateHome }) => {
  const { user } = useAuth();
  const { showToast } = useNotification();

  const [activeTab, setActiveTab] = useState<'analytics' | 'products' | 'orders' | 'quotations' | 'tickets'>('analytics');
  const [stats, setStats] = useState<any | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // New Product Modal State
  const [isNewProductModalOpen, setIsNewProductModalOpen] = useState(false);
  const [newProdName, setNewProdName] = useState('');
  const [newProdCategory, setNewProdCategory] = useState('Backpacks');
  const [newProdSku, setNewProdSku] = useState('');
  const [newProdPrice, setNewProdPrice] = useState(1999);
  const [newProdDiscountPrice, setNewProdDiscountPrice] = useState(1499);
  const [newProdStock, setNewProdStock] = useState(250);
  const [newProdImage, setNewProdImage] = useState('https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&auto=format&fit=crop&q=80');

  useEffect(() => {
    loadAllAdminData();
  }, []);

  const loadAllAdminData = async () => {
    setIsLoading(true);
    try {
      const [dashRes, prodsRes, ordsRes, quotesRes, tixRes] = await Promise.all([
        api.getAdminDashboard(),
        api.getProducts({ limit: 50 }),
        api.getOrders(),
        api.getQuotations(),
        api.getSupportTickets(),
      ]);
      setStats(dashRes.stats);
      setProducts(prodsRes.products);
      setOrders(ordsRes);
      setQuotations(quotesRes);
      setTickets(tixRes);
    } catch (err: any) {
      showToast('error', 'Error', 'Failed to load admin dashboard data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      const res = await api.updateOrderStatus(orderId, newStatus);
      setOrders((prev) => prev.map((o) => (o.id === orderId ? res.order : o)));
      showToast('success', 'Order Updated', `Order status changed to ${newStatus}`);
    } catch (err: any) {
      showToast('error', 'Failed', err.message);
    }
  };

  const handleUpdateQuoteStatus = async (quoteId: string, newStatus: string) => {
    try {
      const res = await api.updateQuotationStatus(quoteId, newStatus);
      setQuotations((prev) => prev.map((q) => (q.id === quoteId ? res.quotation : q)));
      showToast('success', 'Quote Updated', `Quotation status set to ${newStatus}`);
    } catch (err: any) {
      showToast('error', 'Failed', err.message);
    }
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const newP: any = {
        name: newProdName,
        category: newProdCategory,
        sku: newProdSku || `GB-${Date.now().toString().slice(-4)}`,
        b2cPrice: Number(newProdPrice),
        b2cDiscountPrice: Number(newProdDiscountPrice),
        stock: Number(newProdStock),
        lowStockThreshold: 20,
        images: [newProdImage],
        rating: 4.8,
        reviewCount: 0,
        isCustomizable: true,
        colors: [{ name: 'Black', hex: '#0f172a' }, { name: 'Navy Blue', hex: '#1e3a8a' }],
        sizes: ['Standard 28L'],
        description: 'Industrial grade manufacturing with 1000D ballistic nylon and reinforced bar-tack load anchors.',
        shortDescription: 'Heavy-duty backpack designed for institutions and executive commuters.',
        features: ['42-Bar tack stress points', 'YKK anti-theft zipper system', 'Orthopedic back airflow'],
        specifications: {
          material: '1000D Ballistic Fabric',
          warranty: '2 Years Factory Guarantee',
          capacity: '28 Liters',
        },
        b2bPricingSlabs: [
          { minQty: 10, maxQty: 49, pricePerUnit: Math.round(Number(newProdDiscountPrice) * 0.8) },
          { minQty: 50, maxQty: 99, pricePerUnit: Math.round(Number(newProdDiscountPrice) * 0.65) },
          { minQty: 100, maxQty: null, pricePerUnit: Math.round(Number(newProdDiscountPrice) * 0.5) },
        ],
      };

      const res = await api.createProduct(newP);
      setProducts([res.product, ...products]);
      setIsNewProductModalOpen(false);
      showToast('success', 'Product Added', `${res.product.name} added to catalog.`);
    } catch (err: any) {
      showToast('error', 'Failed', err.message);
    }
  };

  if (isLoading) {
    return (
      <div className="bg-[#0a0a0a] min-h-screen flex items-center justify-center px-4 py-20 text-center">
        <div>
          <div className="w-10 h-10 border-2 border-[#222222] border-t-[#c5a059] rounded-full animate-spin mx-auto mb-4" />
          <p className="text-xs uppercase tracking-widest text-[#888888]">Loading Command Center & Analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0a0a0a] text-[#e5e5e5] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#222222]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#141414] border border-[#c5a059] text-[#c5a059] flex items-center justify-center font-bold text-xl shadow-lg">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-serif text-white">Owner & Factory Command Center</h1>
                <span className="bg-[#1a1710] border border-[#c5a059]/40 text-[#c5a059] text-[9px] font-bold px-2 py-0.5 uppercase tracking-widest">
                  Super Admin
                </span>
              </div>
              <p className="text-xs text-[#888888] font-mono">
                GB Pvt. Limited • Gurugram Manufacturing Plant & Institutional Orders
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsNewProductModalOpen(true)}
              className="px-5 py-2.5 bg-[#c5a059] hover:bg-[#dfba73] text-black font-bold text-[10px] uppercase tracking-widest flex items-center gap-1.5 shadow-lg transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Bag Model</span>
            </button>

            <button
              onClick={onNavigateHome}
              className="px-4 py-2.5 bg-[#141414] hover:bg-[#1f1f1f] border border-[#333333] text-[#888888] hover:text-white font-bold text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
            >
              Exit to Storefront
            </button>
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="flex bg-[#0d0d0d] p-1 border border-[#222222] mb-8 overflow-x-auto text-[10px] font-bold uppercase tracking-wider">
          <button
            onClick={() => setActiveTab('analytics')}
            className={`flex items-center gap-2 px-5 py-2.5 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'analytics' ? 'bg-[#1a1a1a] text-[#c5a059] border border-[#c5a059]/40' : 'text-[#888888] hover:text-white'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Revenue & Production Analytics</span>
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`flex items-center gap-2 px-5 py-2.5 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'products' ? 'bg-[#1a1a1a] text-[#c5a059] border border-[#c5a059]/40' : 'text-[#888888] hover:text-white'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>Bag Inventory ({products.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-2 px-5 py-2.5 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'orders' ? 'bg-[#1a1a1a] text-[#c5a059] border border-[#c5a059]/40' : 'text-[#888888] hover:text-white'
            }`}
          >
            <Truck className="w-3.5 h-3.5" />
            <span>Orders & Dispatch ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('quotations')}
            className={`flex items-center gap-2 px-5 py-2.5 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'quotations' ? 'bg-[#1a1a1a] text-[#c5a059] border border-[#c5a059]/40' : 'text-[#888888] hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>B2B Quotes ({quotations.length})</span>
          </button>
        </div>

        {/* TAB 1: ANALYTICS */}
        {activeTab === 'analytics' && stats && (
          <div className="space-y-8">
            {/* 4 Stat Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-[#0d0d0d] p-6 border border-[#222222] shadow-2xl space-y-1">
                <span className="text-[9px] text-[#777777] uppercase tracking-widest font-bold">Total Gross Revenue</span>
                <p className="text-2xl font-serif text-[#c5a059]">₹{stats.totalRevenue.toLocaleString()}</p>
                <span className="text-[10px] text-emerald-400 font-mono block pt-1">
                  B2B: ₹{stats.b2bRevenue.toLocaleString()} • B2C: ₹{stats.b2cRevenue.toLocaleString()}
                </span>
              </div>

              <div className="bg-[#0d0d0d] p-6 border border-[#222222] shadow-2xl space-y-1">
                <span className="text-[9px] text-[#777777] uppercase tracking-widest font-bold">Active Orders</span>
                <p className="text-2xl font-serif text-white">{stats.totalOrders}</p>
                <span className="text-[10px] text-[#888888] block pt-1">
                  {stats.pendingOrders} in manufacturing & dispatch
                </span>
              </div>

              <div className="bg-[#0d0d0d] p-6 border border-[#222222] shadow-2xl space-y-1">
                <span className="text-[9px] text-[#777777] uppercase tracking-widest font-bold">Institutional Quotations</span>
                <p className="text-2xl font-serif text-white">{stats.totalQuotations}</p>
                <span className="text-[10px] text-[#c5a059] block pt-1 font-mono">
                  {stats.pendingQuotations} pending review
                </span>
              </div>

              <div className="bg-[#0d0d0d] p-6 border border-[#222222] shadow-2xl space-y-1">
                <span className="text-[9px] text-[#777777] uppercase tracking-widest font-bold">Production Units In Queue</span>
                <p className="text-2xl font-serif text-white">{stats.productionUnitsInQueue} Bags</p>
                <span className="text-[10px] text-[#888888] block pt-1">Gurugram 45,000 sq.ft Hub</span>
              </div>
            </div>

            {/* B2B vs B2C Split & Institutional Clients Showcase */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 bg-[#0d0d0d] p-6 border border-[#222222] space-y-4">
                <h3 className="font-bold text-xs uppercase tracking-widest text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#c5a059]" />
                  <span>Revenue Channel Breakdown</span>
                </h3>

                <div className="space-y-4 text-xs">
                  <div>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-[#888888]">B2B Institutional Bulk (Schools, Coaching)</span>
                      <span className="font-bold text-[#c5a059] font-mono">
                        {Math.round((stats.b2bRevenue / (stats.totalRevenue || 1)) * 100)}% (₹{stats.b2bRevenue.toLocaleString()})
                      </span>
                    </div>
                    <div className="w-full bg-[#1a1a1a] h-1.5 overflow-hidden">
                      <div
                        className="bg-[#c5a059] h-full"
                        style={{
                          width: `${Math.round((stats.b2bRevenue / (stats.totalRevenue || 1)) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-[#888888]">B2C Retail Orders</span>
                      <span className="font-bold text-emerald-400 font-mono">
                        {Math.round((stats.b2cRevenue / (stats.totalRevenue || 1)) * 100)}% (₹{stats.b2cRevenue.toLocaleString()})
                      </span>
                    </div>
                    <div className="w-full bg-[#1a1a1a] h-1.5 overflow-hidden">
                      <div
                        className="bg-emerald-500 h-full"
                        style={{
                          width: `${Math.round((stats.b2cRevenue / (stats.totalRevenue || 1)) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 bg-[#0d0d0d] p-6 border border-[#222222] space-y-4">
                <h3 className="font-bold text-xs uppercase tracking-widest text-white flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#c5a059]" />
                  <span>Key Institutional Accounts</span>
                </h3>
                <div className="space-y-2 text-xs">
                  <div className="p-3 bg-[#141414] flex items-center justify-between border border-[#222222]">
                    <div>
                      <p className="font-bold text-white">Allen Career Institute (Kota)</p>
                      <p className="text-[11px] text-[#888888]">50,000 Bags / Year • Heavy Study Kits</p>
                    </div>
                    <span className="bg-emerald-950/80 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 font-bold text-[9px] uppercase tracking-wider">
                      Active Partner
                    </span>
                  </div>

                  <div className="p-3 bg-[#141414] flex items-center justify-between border border-[#222222]">
                    <div>
                      <p className="font-bold text-white">Delhi Public School Society</p>
                      <p className="text-[11px] text-[#888888]">Annual School Bags • ErgoKid Spine System</p>
                    </div>
                    <span className="bg-emerald-950/80 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 font-bold text-[9px] uppercase tracking-wider">
                      Active Partner
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: INVENTORY */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="bg-[#0d0d0d] border border-[#222222] overflow-hidden shadow-2xl">
              <div className="p-5 border-b border-[#222222] flex justify-between items-center">
                <h3 className="font-serif text-base text-white">Bag Catalogue & Stock Management</h3>
                <span className="text-xs font-mono text-[#888888]">{products.length} Models Listed</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-[#cccccc]">
                  <thead className="bg-[#141414] text-[#888888] uppercase text-[9px] tracking-wider font-bold">
                    <tr>
                      <th className="p-4">Bag Model</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">SKU</th>
                      <th className="p-4">Retail (B2C)</th>
                      <th className="p-4">Bulk (100+ pcs)</th>
                      <th className="p-4">Stock Level</th>
                      <th className="p-4">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1f1f1f]">
                    {(products || []).map((p) => (
                      <tr key={p.id} className="hover:bg-[#141414]/60">
                        <td className="p-4 flex items-center gap-3">
                          <img
                            src={p.images?.[0] || 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80'}
                            alt={p.name}
                            className="w-10 h-10 object-cover bg-black border border-[#333333] shrink-0"
                          />
                          <span className="font-bold text-white truncate max-w-xs">{p.name}</span>
                        </td>
                        <td className="p-4 font-semibold text-[#c5a059]">{p.category}</td>
                        <td className="p-4 font-mono text-[#888888]">{p.sku}</td>
                        <td className="p-4 font-bold text-white">₹{p.b2cDiscountPrice}</td>
                        <td className="p-4 text-emerald-400 font-bold font-mono">
                          ₹{p.b2bPricingSlabs?.[p.b2bPricingSlabs.length - 1]?.pricePerUnit || p.b2cDiscountPrice}
                        </td>
                        <td className="p-4">
                          <span
                            className={`px-2 py-0.5 text-[9px] uppercase tracking-wider font-bold ${
                              p.stock <= p.lowStockThreshold
                                ? 'bg-rose-950/80 text-rose-400 border border-rose-800/40'
                                : 'bg-[#1a1a1a] text-[#888888] border border-[#2a2a2a]'
                            }`}
                          >
                            {p.stock} units
                          </span>
                        </td>
                        <td className="p-4">
                          <button
                            onClick={() => {
                              const newQty = prompt(`Enter new stock for ${p.name}:`, String(p.stock));
                              if (newQty) {
                                api.updateProduct(p.id, { stock: parseInt(newQty) }).then((res) => {
                                  setProducts(products.map((item) => (item.id === p.id ? res.product : item)));
                                  showToast('success', 'Stock Updated', `${p.name} stock set to ${newQty}`);
                                });
                              }
                            }}
                            className="text-[10px] uppercase tracking-wider text-[#c5a059] hover:underline font-bold"
                          >
                            Adjust Stock
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ORDERS */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="bg-[#0d0d0d] border border-[#222222] overflow-hidden shadow-2xl">
              <div className="p-5 border-b border-[#222222] flex justify-between items-center">
                <h3 className="font-serif text-base text-white">Order Processing & Logistics</h3>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-[#cccccc]">
                  <thead className="bg-[#141414] text-[#888888] uppercase text-[9px] tracking-wider font-bold">
                    <tr>
                      <th className="p-4">Order ID</th>
                      <th className="p-4">Customer / Org</th>
                      <th className="p-4">Type</th>
                      <th className="p-4">Items / Total</th>
                      <th className="p-4">Payment</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Update Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1f1f1f]">
                    {(orders || []).map((ord) => (
                      <tr key={ord.id} className="hover:bg-[#141414]/60">
                        <td className="p-4 font-mono font-bold text-[#c5a059]">{ord.orderNumber}</td>
                        <td className="p-4">
                          <p className="font-bold text-white">{ord.userName}</p>
                          <p className="text-[10px] text-[#888888] font-mono">{ord.userEmail}</p>
                        </td>
                        <td className="p-4">
                          <span
                            className={`px-2 py-0.5 text-[9px] uppercase tracking-wider font-bold ${
                              ord.customerType === 'B2B'
                                ? 'bg-amber-950/80 text-[#c5a059] border border-[#c5a059]/40'
                                : 'bg-[#1a1a1a] text-[#888888]'
                            }`}
                          >
                            {ord.customerType}
                          </span>
                        </td>
                        <td className="p-4">
                          <p className="font-bold text-white">₹{ord.grandTotal.toLocaleString()}</p>
                          <p className="text-[10px] text-[#888888]">{ord.items.length} items</p>
                        </td>
                        <td className="p-4">
                          <span
                            className={`px-2 py-0.5 text-[9px] uppercase tracking-wider font-bold ${
                              ord.paymentStatus === 'PAID'
                                ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-500/30'
                                : 'bg-amber-950/80 text-[#c5a059] border border-[#c5a059]/30'
                            }`}
                          >
                            {ord.paymentStatus}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="font-bold text-white uppercase text-[10px] tracking-wider">{ord.orderStatus}</span>
                        </td>
                        <td className="p-4">
                          <select
                            value={ord.orderStatus}
                            onChange={(e) => handleUpdateOrderStatus(ord.id, e.target.value)}
                            className="bg-[#141414] border border-[#333333] text-xs p-1.5 text-white focus:border-[#c5a059] focus:outline-none"
                          >
                            <option value="PENDING">PENDING</option>
                            <option value="CONFIRMED">CONFIRMED</option>
                            <option value="IN_PRODUCTION">IN PRODUCTION</option>
                            <option value="QUALITY_CHECK">QUALITY CHECK</option>
                            <option value="SHIPPED">SHIPPED</option>
                            <option value="DELIVERED">DELIVERED</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: QUOTATIONS */}
        {activeTab === 'quotations' && (
          <div className="space-y-6">
            <div className="bg-[#0d0d0d] border border-[#222222] overflow-hidden shadow-2xl">
              <div className="p-5 border-b border-[#222222]">
                <h3 className="font-serif text-base text-white">Institutional B2B Quotations Desk</h3>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-[#cccccc]">
                  <thead className="bg-[#141414] text-[#888888] uppercase text-[9px] tracking-wider font-bold">
                    <tr>
                      <th className="p-4">Quote No</th>
                      <th className="p-4">Organization Name</th>
                      <th className="p-4">Bag Model & Units</th>
                      <th className="p-4">Custom Branding</th>
                      <th className="p-4">Quote Value</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1f1f1f]">
                    {(quotations || []).map((q) => (
                      <tr key={q.id} className="hover:bg-[#141414]/60">
                        <td className="p-4 font-mono font-bold text-[#c5a059]">{q.quoteNumber}</td>
                        <td className="p-4">
                          <p className="font-bold text-white">{q.organizationName}</p>
                          <p className="text-[10px] text-[#888888] font-mono">{q.userName} ({q.userEmail})</p>
                        </td>
                        <td className="p-4">
                          <p className="font-bold text-white">{q.items[0]?.quantity} Units</p>
                          <p className="text-[10px] text-[#888888]">{q.items[0]?.productName}</p>
                        </td>
                        <td className="p-4 text-[#c5a059] font-semibold">
                          {q.items[0]?.customPrintingType || 'Standard'}
                        </td>
                        <td className="p-4 font-bold text-[#c5a059]">
                          ₹{q.grandTotal.toLocaleString()}
                        </td>
                        <td className="p-4">
                          <span
                            className={`px-2 py-0.5 text-[9px] uppercase tracking-wider font-bold ${
                              q.status === 'APPROVED'
                                ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-500/30'
                                : 'bg-amber-950/80 text-[#c5a059] border border-[#c5a059]/30'
                            }`}
                          >
                            {q.status}
                          </span>
                        </td>
                        <td className="p-4 flex items-center gap-2">
                          <button
                            onClick={() => handleUpdateQuoteStatus(q.id, 'APPROVED')}
                            className="p-1.5 bg-emerald-700 hover:bg-emerald-600 text-white cursor-pointer"
                            title="Approve Quote"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleUpdateQuoteStatus(q.id, 'REJECTED')}
                            className="p-1.5 bg-rose-700 hover:bg-rose-600 text-white cursor-pointer"
                            title="Reject Quote"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* New Product Modal */}
      {isNewProductModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0d0d0d] border border-[#222222] p-6 max-w-lg w-full text-white space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#222222] pb-3">
              <h3 className="font-serif text-base text-white">Add New Bag Model to Production</h3>
              <button
                onClick={() => setIsNewProductModalOpen(false)}
                className="text-[#888888] hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="space-y-3 text-xs">
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#888888] mb-1 font-bold">Bag Model Name *</label>
                <input
                  type="text"
                  required
                  value={newProdName}
                  onChange={(e) => setNewProdName(e.target.value)}
                  placeholder="e.g. GB Apex Ballistic 35L"
                  className="w-full px-3 py-2 bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#888888] mb-1 font-bold">Category</label>
                  <select
                    value={newProdCategory}
                    onChange={(e) => setNewProdCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                  >
                    <option>Backpacks</option>
                    <option>School Bags</option>
                    <option>College & Coaching Bags</option>
                    <option>Laptop & Office Bags</option>
                    <option>Travel & Duffle Bags</option>
                    <option>Customized & Corporate Bags</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#888888] mb-1 font-bold">Initial Stock (Units)</label>
                  <input
                    type="number"
                    value={newProdStock}
                    onChange={(e) => setNewProdStock(parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#888888] mb-1 font-bold">MRP (₹)</label>
                  <input
                    type="number"
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#888888] mb-1 font-bold">Retail Discounted Price (₹)</label>
                  <input
                    type="number"
                    value={newProdDiscountPrice}
                    onChange={(e) => setNewProdDiscountPrice(parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#888888] mb-1 font-bold">Image URL</label>
                <input
                  type="url"
                  value={newProdImage}
                  onChange={(e) => setNewProdImage(e.target.value)}
                  className="w-full px-3 py-2 bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#c5a059] hover:bg-[#dfba73] text-black font-bold text-[10px] uppercase tracking-widest shadow-lg mt-2 cursor-pointer transition-colors"
              >
                Create & Publish to Catalogue
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
