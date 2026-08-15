import React, { useState, useEffect } from 'react';
import { Order, Quotation, SupportTicket } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { api } from '../../services/api';
import {
  Package,
  Truck,
  FileText,
  MessageSquare,
  Building2,
  Clock,
  CheckCircle2,
  AlertCircle,
  Download,
  Eye,
  Send,
  Plus,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

interface CustomerDashboardProps {
  initialTab?: 'orders' | 'quotes' | 'support' | 'profile';
  targetOrderId?: string;
  onNavigateCatalogue: () => void;
}

export const CustomerDashboard: React.FC<CustomerDashboardProps> = ({
  initialTab = 'orders',
  targetOrderId,
  onNavigateCatalogue,
}) => {
  const { user, organization, isB2B } = useAuth();
  const { showToast } = useNotification();

  const [activeTab, setActiveTab] = useState<'orders' | 'quotes' | 'support' | 'profile'>(initialTab);
  const [orders, setOrders] = useState<Order[]>([]);
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // New Ticket Form
  const [newTicketSubject, setNewTicketSubject] = useState('');
  const [newTicketCategory, setNewTicketCategory] = useState<'ORDER_TRACKING' | 'BULK_QUOTATION' | 'CUSTOM_DESIGN' | 'WARRANTY' | 'BILLING'>('ORDER_TRACKING');
  const [newTicketMessage, setNewTicketMessage] = useState('');
  const [isSubmittingTicket, setIsSubmittingTicket] = useState(false);

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const ordersRes = await api.getOrders();
      setOrders(ordersRes);

      if (targetOrderId) {
        const matched = ordersRes.find((o: Order) => o.id === targetOrderId);
        if (matched) setSelectedOrder(matched);
      } else if (ordersRes.length > 0) {
        setSelectedOrder(ordersRes[0]);
      }

      const quotesRes = await api.getQuotations();
      setQuotations(quotesRes);

      const ticketsRes = await api.getSupportTickets();
      setTickets(ticketsRes);
    } catch (err: any) {
      showToast('error', 'Error', 'Failed to fetch dashboard records');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTicketSubject || !newTicketMessage) return;
    setIsSubmittingTicket(true);
    try {
      const newT = await api.createSupportTicket({
        userId: user?.id || 'usr-guest',
        userName: user?.name || 'Customer',
        userEmail: user?.email || 'customer@gmail.com',
        subject: newTicketSubject,
        category: newTicketCategory,
        message: newTicketMessage,
      });
      setTickets([newT, ...tickets]);
      setNewTicketSubject('');
      setNewTicketMessage('');
      showToast('success', 'Ticket Created', `Support ticket #${newT.ticketNumber} opened successfully.`);
    } catch (err: any) {
      showToast('error', 'Failed', 'Could not open support ticket');
    } finally {
      setIsSubmittingTicket(false);
    }
  };

  return (
    <div className="bg-[#0a0a0a] text-[#e5e5e5] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dashboard Title Header */}
        <div className="bg-[#0d0d0d] text-white p-6 sm:p-8 mb-8 border border-[#222222] shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-[#141414] border border-[#c5a059] text-[#c5a059] font-bold text-2xl flex items-center justify-center shadow-lg font-serif">
              {user?.name?.charAt(0) || 'G'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-serif text-white">{user?.name || 'Guest Client'}</h1>
                <span className="bg-[#1a1710] border border-[#c5a059]/40 text-[#c5a059] text-[9px] font-bold px-2 py-0.5 uppercase tracking-widest">
                  {user?.role === 'SUPER_ADMIN'
                    ? 'Super Admin'
                    : isB2B
                    ? 'B2B Partner'
                    : 'Verified Client'}
                </span>
              </div>
              <p className="text-xs text-[#888888] mt-0.5 font-mono">
                {organization?.name || user?.organizationName
                  ? `${organization?.name || user?.organizationName} • ${user?.email}`
                  : user?.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onNavigateCatalogue}
              className="px-5 py-2.5 bg-[#c5a059] text-black font-bold text-[10px] uppercase tracking-widest hover:bg-[#dfba73] transition-colors cursor-pointer"
            >
              Order New Bags
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-[#0d0d0d] p-1 border border-[#222222] mb-8 overflow-x-auto text-[10px] font-bold uppercase tracking-wider">
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-2 px-5 py-2.5 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'orders'
                ? 'bg-[#1a1a1a] text-[#c5a059] border border-[#c5a059]/40'
                : 'text-[#888888] hover:text-white'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>Orders & Consignments ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('quotes')}
            className={`flex items-center gap-2 px-5 py-2.5 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'quotes'
                ? 'bg-[#1a1a1a] text-[#c5a059] border border-[#c5a059]/40'
                : 'text-[#888888] hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-[#c5a059]" />
            <span>B2B Quotations ({quotations.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('support')}
            className={`flex items-center gap-2 px-5 py-2.5 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'support'
                ? 'bg-[#1a1a1a] text-[#c5a059] border border-[#c5a059]/40'
                : 'text-[#888888] hover:text-white'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Concierge & Tickets ({tickets.length})</span>
          </button>
        </div>

        {/* TAB 1: ORDERS & TRACKING */}
        {activeTab === 'orders' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Orders List (Left 5 Cols) */}
            <div className="lg:col-span-5 space-y-4">
              <h3 className="font-bold text-xs uppercase tracking-widest text-[#888888]">Your Order History</h3>
              {(!orders || orders.length === 0) ? (
                <div className="bg-[#0d0d0d] p-8 border border-[#222222] text-center">
                  <Package className="w-10 h-10 text-[#444444] mx-auto mb-2" />
                  <p className="font-bold text-xs text-[#888888]">No orders placed yet</p>
                </div>
              ) : (
                (orders || []).map((ord) => {
                  const isSelected = selectedOrder?.id === ord.id;
                  return (
                    <div
                      key={ord.id}
                      onClick={() => setSelectedOrder(ord)}
                      className={`p-4 border bg-[#0d0d0d] transition-all cursor-pointer space-y-3 ${
                        isSelected
                          ? 'border-[#c5a059] bg-[#141414] shadow-md'
                          : 'border-[#222222] hover:border-[#333333]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-xs text-white">
                          {ord.orderNumber}
                        </span>
                        <span
                          className={`text-[9px] font-bold px-2 py-0.5 uppercase tracking-wider ${
                            ord.orderStatus === 'DELIVERED'
                              ? 'bg-emerald-950/70 border border-emerald-500/40 text-emerald-400'
                              : ord.orderStatus === 'SHIPPED'
                              ? 'bg-sky-950/70 border border-sky-500/40 text-sky-400'
                              : 'bg-amber-950/70 border border-[#c5a059]/40 text-[#c5a059]'
                          }`}
                        >
                          {ord.orderStatus}
                        </span>
                      </div>

                      <div className="text-xs text-[#888888] space-y-0.5">
                        <p className="text-[#cccccc]">{ord.items.length} items • ₹{ord.grandTotal.toLocaleString()}</p>
                        <p className="text-[11px] font-mono">Placed on: {new Date(ord.createdAt).toLocaleDateString()}</p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#1f1f1f] text-xs">
                        <span className="font-mono text-[10px] text-[#666666]">
                          AWB: {ord.trackingNumber || 'BD-88902143'}
                        </span>
                        <span className="font-bold text-[#c5a059] text-[10px] uppercase tracking-wider">View Tracking →</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Live Tracking Milestones Detail (Right 7 Cols) */}
            <div className="lg:col-span-7">
              {selectedOrder ? (
                <div className="bg-[#0d0d0d] p-6 sm:p-8 border border-[#222222] shadow-2xl space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1f1f1f] pb-4">
                    <div>
                      <span className="text-[9px] text-[#777777] font-bold uppercase tracking-widest block">
                        Consignment Status
                      </span>
                      <h2 className="text-xl font-serif text-white mt-0.5">{selectedOrder.orderNumber}</h2>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => alert(`Downloading Invoice PDF for ${selectedOrder.orderNumber}`)}
                        className="px-3.5 py-1.5 bg-[#141414] hover:bg-[#1f1f1f] border border-[#333333] text-[#c5a059] text-[10px] uppercase tracking-wider font-bold flex items-center gap-1.5 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Tax Invoice PDF</span>
                      </button>
                    </div>
                  </div>

                  {/* Consignment AWB Box */}
                  <div className="bg-[#141414] border border-[#222222] text-white p-4 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-black border border-[#c5a059] text-[#c5a059] flex items-center justify-center font-bold">
                        <Truck className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-white uppercase text-xs tracking-wider">Courier: Blue Dart Air Express</p>
                        <p className="text-[#888888] font-mono text-[11px]">
                          Consignment No: {selectedOrder.trackingNumber || 'BD-88902143'}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] text-[#777777] block uppercase tracking-widest">Est. Delivery</span>
                      <span className="font-bold text-[#c5a059] text-xs font-mono">{selectedOrder.estimatedDelivery}</span>
                    </div>
                  </div>

                  {/* Milestones Progress Timeline */}
                  <div className="space-y-4 pt-2">
                    <h4 className="font-bold text-[10px] text-[#888888] uppercase tracking-widest">
                      Manufacturing & Logistics Milestones
                    </h4>

                    <div className="space-y-6 relative pl-6 border-l border-[#222222]">
                      {/* Step 1: Placed */}
                      <div className="relative">
                        <div className="absolute -left-[29px] top-0 w-3.5 h-3.5 bg-[#c5a059] border border-black" />
                        <p className="font-bold text-xs text-white">Order Placed & Verified</p>
                        <p className="text-[11px] text-[#888888]">Order logged into production system at Gurugram hub.</p>
                      </div>

                      {/* Step 2: In Production */}
                      <div className="relative">
                        <div className="absolute -left-[29px] top-0 w-3.5 h-3.5 bg-[#c5a059] border border-black" />
                        <p className="font-bold text-xs text-white">CAD Cutting & Bar-Tack Stitching</p>
                        <p className="text-[11px] text-[#888888]">Automated computerized pattern stitching & stress inspection.</p>
                      </div>

                      {/* Step 3: Dispatched */}
                      <div className="relative">
                        <div
                          className={`absolute -left-[29px] top-0 w-3.5 h-3.5 border border-black ${
                            selectedOrder.orderStatus === 'SHIPPED' || selectedOrder.orderStatus === 'DELIVERED'
                              ? 'bg-[#c5a059]'
                              : 'bg-[#333333]'
                          }`}
                        />
                        <p className="font-bold text-xs text-white">Dispatched from Factory Hub</p>
                        <p className="text-[11px] text-[#888888]">Handed over to Blue Dart Express logistics fleet.</p>
                      </div>

                      {/* Step 4: Delivered */}
                      <div className="relative">
                        <div
                          className={`absolute -left-[29px] top-0 w-3.5 h-3.5 border border-black ${
                            selectedOrder.orderStatus === 'DELIVERED'
                              ? 'bg-[#c5a059]'
                              : 'bg-[#333333]'
                          }`}
                        />
                        <p className="font-bold text-xs text-white">Delivered to Consignee Address</p>
                        <p className="text-[11px] text-[#888888]">Delivered to: {selectedOrder.shippingAddress?.streetAddress}, {selectedOrder.shippingAddress?.city}</p>
                      </div>
                    </div>
                  </div>

                  {/* Items Summary */}
                  <div className="pt-4 border-t border-[#1f1f1f] space-y-3">
                    <h4 className="font-bold text-xs uppercase tracking-widest text-[#888888]">Consignment Items</h4>
                    <div className="space-y-2">
                      {(selectedOrder.items || []).map((it, idx) => (
                        <div key={idx} className="flex justify-between items-center text-xs p-2.5 bg-[#141414] border border-[#222222]">
                          <span className="font-semibold text-[#cccccc]">
                            {it.quantity}x {it.productName} ({it.color})
                          </span>
                          <span className="font-bold text-white">₹{it.subtotal.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-[#0d0d0d] p-12 border border-[#222222] text-center">
                  <p className="text-xs text-[#888888]">Select an order from the left to view detailed tracking.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: B2B QUOTATIONS */}
        {activeTab === 'quotes' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif text-lg text-white">Your Institutional Quotations</h3>
                <p className="text-xs text-[#888888]">Formal factory quotations generated for bulk batches and customized orders.</p>
              </div>
            </div>

            {(!quotations || quotations.length === 0) ? (
              <div className="bg-[#0d0d0d] p-12 border border-[#222222] text-center">
                <FileText className="w-12 h-12 text-[#444444] mx-auto mb-2" />
                <p className="font-bold text-sm text-white">No active quotations</p>
                <p className="text-xs text-[#888888] mt-1">Configure an institutional bulk quote from the Bulk Portal.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(quotations || []).map((q) => (
                  <div
                    key={q.id}
                    className="bg-[#0d0d0d] p-6 border border-[#222222] shadow-2xl space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-xs text-[#c5a059] bg-[#141414] border border-[#c5a059]/40 px-2.5 py-1">
                          {q.quoteNumber}
                        </span>
                        <span
                          className={`text-[9px] font-bold px-2 py-0.5 uppercase tracking-wider ${
                            q.status === 'APPROVED'
                              ? 'bg-emerald-950/80 border border-emerald-500/40 text-emerald-400'
                              : 'bg-amber-950/80 border border-[#c5a059]/40 text-[#c5a059]'
                          }`}
                        >
                          {q.status}
                        </span>
                      </div>

                      <div>
                        <h4 className="font-bold text-sm text-white">{q.organizationName}</h4>
                        <p className="text-xs text-[#888888] mt-0.5">
                          {q.items[0]?.quantity} Units • {q.items[0]?.productName}
                        </p>
                      </div>

                      <div className="p-3 bg-[#141414] border border-[#222222] space-y-1.5 text-xs">
                        <div className="flex justify-between">
                          <span className="text-[#888888]">Unit Base Rate:</span>
                          <span className="font-bold text-white">₹{q.items[0]?.unitPrice}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#888888]">Custom Branding:</span>
                          <span className="font-bold text-[#c5a059]">{q.items[0]?.customPrintingType}</span>
                        </div>
                        <div className="flex justify-between font-bold text-[#c5a059] pt-1.5 border-t border-[#222222]">
                          <span>Total Quote Value:</span>
                          <span>₹{q.grandTotal.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 flex items-center gap-2">
                      <button
                        onClick={() => alert(`Downloading formal PDF for ${q.quoteNumber}...`)}
                        className="flex-1 py-2.5 bg-[#c5a059] hover:bg-[#dfba73] text-black font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download PDF</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: SUPPORT TICKETS */}
        {activeTab === 'support' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Open Ticket Form (Left 5 Cols) */}
            <div className="lg:col-span-5 bg-[#0d0d0d] p-6 border border-[#222222] shadow-2xl space-y-4">
              <h3 className="font-bold text-xs uppercase tracking-widest text-[#c5a059] flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#c5a059]" />
                <span>Open a Support Ticket</span>
              </h3>

              <form onSubmit={handleCreateTicket} className="space-y-3 text-xs">
                <div>
                  <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">Subject</label>
                  <input
                    type="text"
                    required
                    value={newTicketSubject}
                    onChange={(e) => setNewTicketSubject(e.target.value)}
                    placeholder="e.g. Inquire about batch delivery status"
                    className="w-full px-3 py-2 bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">Category</label>
                  <select
                    value={newTicketCategory}
                    onChange={(e) => setNewTicketCategory(e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                  >
                    <option value="ORDER_TRACKING">Order Tracking / Logistics</option>
                    <option value="BULK_QUOTATION">Bulk Quotation Modification</option>
                    <option value="CUSTOM_DESIGN">Custom Logo / CAD Assistance</option>
                    <option value="WARRANTY">2-Year Factory Warranty Claim</option>
                    <option value="BILLING">GST Invoicing & Billing</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">Message Details</label>
                  <textarea
                    required
                    rows={4}
                    value={newTicketMessage}
                    onChange={(e) => setNewTicketMessage(e.target.value)}
                    placeholder="Describe your question or issue in detail..."
                    className="w-full px-3 py-2 bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmittingTicket}
                  className="w-full py-3 bg-[#c5a059] hover:bg-[#dfba73] text-black font-bold text-[10px] uppercase tracking-widest shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5 text-black" />
                  <span>Submit Ticket to Factory Desk</span>
                </button>
              </form>
            </div>

            {/* Tickets List (Right 7 Cols) */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-bold text-xs uppercase tracking-widest text-[#888888]">Your Tickets</h3>
              {(!tickets || tickets.length === 0) ? (
                <div className="bg-[#0d0d0d] p-8 border border-[#222222] text-center">
                  <p className="text-xs text-[#888888]">No support tickets found.</p>
                </div>
              ) : (
                (tickets || []).map((t) => (
                  <div key={t.id} className="bg-[#0d0d0d] p-5 border border-[#222222] space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-xs text-[#c5a059] bg-[#141414] border border-[#c5a059]/40 px-2 py-0.5">
                        {t.ticketNumber}
                      </span>
                      <span
                        className={`text-[9px] font-bold px-2 py-0.5 uppercase tracking-wider ${
                          t.status === 'RESOLVED'
                            ? 'bg-emerald-950/80 border border-emerald-500/40 text-emerald-400'
                            : 'bg-amber-950/80 border border-[#c5a059]/40 text-[#c5a059]'
                        }`}
                      >
                        {t.status}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-bold text-xs text-white">{t.subject}</h4>
                      <p className="text-xs text-[#aaaaaa] mt-1">{t.message}</p>
                    </div>

                    <div className="pt-2 border-t border-[#1f1f1f] flex items-center justify-between text-[10px] text-[#666666] font-mono">
                      <span>Category: {t.category}</span>
                      <span>{new Date(t.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
