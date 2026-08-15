import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { api } from '../../services/api';
import {
  CreditCard,
  Building2,
  Truck,
  CheckCircle2,
  ShieldCheck,
  ArrowLeft,
  Lock,
  Download,
  Package,
  Sparkles,
  Smartphone,
  Landmark,
} from 'lucide-react';

interface CheckoutPageProps {
  onBackToShopping: () => void;
  onNavigateTracking: (orderId: string) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  onBackToShopping,
  onNavigateTracking,
}) => {
  const {
    items,
    subtotal,
    totalCustomizationFee,
    appliedCoupon,
    couponDiscount,
    shippingFee,
    gstTax,
    grandTotal,
    clearCart,
  } = useCart();
  const { user, organization, isB2B } = useAuth();
  const { showToast } = useNotification();

  // Address State
  const [fullName, setFullName] = useState(user?.name || 'Rahul Sharma');
  const [email, setEmail] = useState(user?.email || 'rahul.sharma@gmail.com');
  const [phone, setPhone] = useState(user?.phone || '+91 98765 43210');
  const [streetAddress, setStreetAddress] = useState('Flat 402, Sunshine Heights, Sector 45');
  const [landmark, setLandmark] = useState('Near Cyber City Metro');
  const [city, setCity] = useState(organization?.address?.city || 'Gurugram');
  const [state, setState] = useState(organization?.address?.state || 'Haryana');
  const [pincode, setPincode] = useState('122003');

  // B2B Invoicing
  const [isB2BInvoiceNeeded, setIsB2BInvoiceNeeded] = useState(isB2B);
  const [companyName, setCompanyName] = useState(organization?.name || user?.organizationName || '');
  const [gstin, setGstin] = useState(organization?.gstNumber || '');
  const [purchaseOrderNumber, setPurchaseOrderNumber] = useState('');

  // Payment Options
  const [paymentMethod, setPaymentMethod] = useState<'ONLINE_RAZORPAY' | 'COD' | 'PURCHASE_ORDER'>(
    isB2B && grandTotal > 15000 ? 'PURCHASE_ORDER' : 'ONLINE_RAZORPAY'
  );
  const [upiId, setUpiId] = useState('user@okaxis');
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<any | null>(null);

  if (items.length === 0 && !confirmedOrder) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <Package className="w-14 h-14 text-[#444444] mx-auto mb-4" />
        <h2 className="text-xl font-serif text-white">Your Cart is Empty</h2>
        <p className="text-xs text-[#888888] mt-1 mb-6">Select pieces from the catalogue before proceeding to checkout.</p>
        <button
          onClick={onBackToShopping}
          className="px-6 py-3 bg-[#c5a059] text-black font-bold text-[10px] uppercase tracking-widest hover:bg-[#dfba73] cursor-pointer"
        >
          Return to Catalogue
        </button>
      </div>
    );
  }

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      // Build order items
      const orderItems = items.map((it) => ({
        productId: it.product.id,
        productName: it.product.name,
        sku: it.product.sku,
        quantity: it.quantity,
        unitPrice: it.unitPrice,
        color: it.selectedColor || 'Standard',
        size: it.selectedSize || 'Standard',
        isCustomized: Boolean(it.isCustomized),
        customLogoUrl: it.customLogoUrl,
        customPrintingType: it.customPrintingType,
        customBrandingPosition: it.customBrandingPosition,
        customNotes: it.customNotes,
        customizationFeePerUnit: it.customizationFeePerUnit || 0,
        subtotal: (it.unitPrice + (it.customizationFeePerUnit || 0)) * it.quantity,
      }));

      const orderPayload = {
        userId: user?.id || 'usr-guest',
        userEmail: email,
        userName: fullName,
        customerType: isB2B || isB2BInvoiceNeeded ? 'B2B' : 'B2C',
        organizationName: isB2BInvoiceNeeded ? companyName : undefined,
        gstNumber: isB2BInvoiceNeeded ? gstin : undefined,
        items: orderItems,
        subtotal,
        customizationTotal: totalCustomizationFee,
        discountAmount: couponDiscount,
        couponCode: appliedCoupon?.code,
        shippingFee,
        gstTax,
        grandTotal,
        paymentStatus: paymentMethod === 'COD' || paymentMethod === 'PURCHASE_ORDER' ? 'PENDING' : 'PAID',
        paymentMethod,
        shippingAddress: {
          name: fullName,
          phone,
          streetAddress,
          landmark,
          city,
          state,
          pincode,
        },
      };

      const res = await api.createOrder(orderPayload);
      setConfirmedOrder(res.order);
      clearCart();
      showToast('success', 'Order Confirmed!', `Your order #${res.order.orderNumber} has been placed successfully.`);
    } catch (err: any) {
      showToast('error', 'Checkout Failed', err.message || 'Payment processing failed');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-[#0a0a0a] text-[#e5e5e5] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between pb-6 mb-8 border-b border-[#222222]">
          <button
            onClick={onBackToShopping}
            className="flex items-center gap-2 text-xs font-bold text-[#888888] hover:text-[#c5a059] cursor-pointer uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Continue Shopping</span>
          </button>
          <div className="flex items-center gap-2 text-[10px] text-[#777777] uppercase tracking-widest font-mono">
            <Lock className="w-3.5 h-3.5 text-[#c5a059]" />
            <span>256-Bit SSL Secured Checkout</span>
          </div>
        </div>

        {confirmedOrder ? (
          /* Order Confirmation Screen */
          <div className="max-w-3xl mx-auto bg-[#0d0d0d] p-8 sm:p-12 border border-[#222222] shadow-2xl text-center space-y-6">
            <div className="w-16 h-16 bg-[#141414] border border-[#c5a059] text-[#c5a059] flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-mono font-bold bg-[#141414] border border-[#c5a059]/40 text-[#c5a059] px-3 py-1 uppercase tracking-widest">
                ORDER NUMBER: {confirmedOrder.orderNumber}
              </span>
              <h1 className="text-2xl sm:text-3xl font-serif text-white pt-2">
                Order Confirmed
              </h1>
              <p className="text-xs sm:text-sm text-[#888888] max-w-md mx-auto">
                We've received your order and dispatched invoice and consignment records to{' '}
                <strong className="text-white">{confirmedOrder.userEmail}</strong>.
              </p>
            </div>

            {/* Tracking Summary Card */}
            <div className="bg-[#121212] p-6 border border-[#222222] text-left space-y-4 text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#1f1f1f]">
                <div>
                  <span className="text-[9px] text-[#777777] uppercase tracking-wider font-bold">Consignment Tracking Number</span>
                  <p className="font-mono font-bold text-sm text-white mt-0.5">
                    {confirmedOrder.trackingNumber || 'BD-88902143 (Blue Dart Express)'}
                  </p>
                </div>
                <div className="sm:text-right">
                  <span className="text-[9px] text-[#777777] uppercase tracking-wider font-bold">Estimated Delivery</span>
                  <p className="font-bold text-[#c5a059] text-xs mt-0.5">{confirmedOrder.estimatedDelivery}</p>
                </div>
              </div>

              {/* Order Items Preview */}
              <div className="space-y-2">
                <p className="font-bold text-[#777777] uppercase text-[9px] tracking-wider">Order Items</p>
                {confirmedOrder.items?.map((it: any, i: number) => (
                  <div key={i} className="flex justify-between items-center text-xs">
                    <span className="text-[#cccccc]">
                      {it.quantity}x {it.productName} ({it.color})
                    </span>
                    <span className="font-bold text-white">₹{it.subtotal?.toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-[#1f1f1f] flex justify-between items-baseline">
                <span className="font-bold text-xs uppercase tracking-wider text-[#888888]">Grand Total Paid</span>
                <span className="text-xl font-bold text-[#c5a059]">
                  ₹{confirmedOrder.grandTotal?.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
              <button
                onClick={() => onNavigateTracking(confirmedOrder.id)}
                className="w-full sm:w-auto px-6 py-3.5 bg-[#c5a059] hover:bg-[#dfba73] text-black font-bold text-[10px] uppercase tracking-widest shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Truck className="w-4 h-4 text-black" />
                <span>Track Live Consignment</span>
              </button>

              <button
                onClick={() => {
                  alert(`Downloading Official GST Tax Invoice for Order #${confirmedOrder.orderNumber}`);
                }}
                className="w-full sm:w-auto px-6 py-3.5 bg-[#141414] hover:bg-[#222222] text-[#888888] hover:text-white border border-[#333333] font-bold text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Tax Invoice</span>
              </button>
            </div>
          </div>
        ) : (
          /* Main Checkout Multi-Step Form */
          <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left 7 Columns: Shipping, Billing & Invoicing */}
            <div className="lg:col-span-7 space-y-6">
              {/* 1. Contact & Shipping Address */}
              <div className="bg-[#0d0d0d] p-6 border border-[#222222] space-y-4">
                <div className="flex items-center gap-2 border-b border-[#1f1f1f] pb-3">
                  <span className="w-5 h-5 bg-[#161616] border border-[#c5a059]/40 text-[#c5a059] font-bold text-[10px] flex items-center justify-center">
                    1
                  </span>
                  <h3 className="font-bold text-xs uppercase tracking-widest text-white">Delivery & Consignee Address</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">Full Name / Receiver *</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3 py-2 bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">Mobile (Dispatch SMS) *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2 bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">Email (Invoice PDF) *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2 bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">Street Address / Campus *</label>
                    <input
                      type="text"
                      required
                      value={streetAddress}
                      onChange={(e) => setStreetAddress(e.target.value)}
                      className="w-full px-3 py-2 bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">Landmark</label>
                    <input
                      type="text"
                      value={landmark}
                      onChange={(e) => setLandmark(e.target.value)}
                      className="w-full px-3 py-2 bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">PIN Code *</label>
                    <input
                      type="text"
                      required
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="w-full px-3 py-2 bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">City *</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3 py-2 bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">State *</label>
                    <input
                      type="text"
                      required
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full px-3 py-2 bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>
                </div>
              </div>

              {/* 2. Institutional GST Invoicing Check */}
              <div className="bg-[#0d0d0d] p-6 border border-[#222222] space-y-4">
                <div className="flex items-center justify-between border-b border-[#1f1f1f] pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 bg-[#161616] border border-[#c5a059]/40 text-[#c5a059] font-bold text-[10px] flex items-center justify-center">
                      2
                    </span>
                    <h3 className="font-bold text-xs uppercase tracking-widest text-white">GST Tax Invoicing & Input Credit</h3>
                  </div>
                  <label className="flex items-center gap-2 text-xs font-bold text-[#c5a059] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isB2BInvoiceNeeded}
                      onChange={(e) => setIsB2BInvoiceNeeded(e.target.checked)}
                      className="w-4 h-4 rounded accent-[#c5a059]"
                    />
                    <span className="text-[10px] uppercase tracking-wider">Add Business GSTIN</span>
                  </label>
                </div>

                {isB2BInvoiceNeeded && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-[#141414] p-4 border border-[#2a2a2a]">
                    <div>
                      <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">Organization Name *</label>
                      <input
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Allen Career Institute / DPS"
                        className="w-full px-3 py-2 bg-[#0d0d0d] border border-[#333333] text-white focus:outline-none focus:border-[#c5a059]"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">GSTIN Number (15 digits) *</label>
                      <input
                        type="text"
                        value={gstin}
                        onChange={(e) => setGstin(e.target.value)}
                        placeholder="08AAACA5432B1Z3"
                        className="w-full px-3 py-2 bg-[#0d0d0d] border border-[#333333] text-white uppercase font-mono focus:outline-none focus:border-[#c5a059]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">Purchase Order (PO) Number (Optional)</label>
                      <input
                        type="text"
                        value={purchaseOrderNumber}
                        onChange={(e) => setPurchaseOrderNumber(e.target.value)}
                        placeholder="PO-2026-ALLEN-091"
                        className="w-full px-3 py-2 bg-[#0d0d0d] border border-[#333333] text-white focus:outline-none focus:border-[#c5a059]"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* 3. Payment Method */}
              <div className="bg-[#0d0d0d] p-6 border border-[#222222] space-y-4">
                <div className="flex items-center gap-2 border-b border-[#1f1f1f] pb-3">
                  <span className="w-5 h-5 bg-[#161616] border border-[#c5a059]/40 text-[#c5a059] font-bold text-[10px] flex items-center justify-center">
                    3
                  </span>
                  <h3 className="font-bold text-xs uppercase tracking-widest text-white">Select Payment Channel</h3>
                </div>

                <div className="space-y-3 text-xs">
                  {/* Razorpay Online */}
                  <label
                    className={`flex items-start gap-3 p-4 border transition-all cursor-pointer ${
                      paymentMethod === 'ONLINE_RAZORPAY'
                        ? 'border-[#c5a059] bg-[#141414] shadow-md'
                        : 'border-[#222222] hover:border-[#333333] bg-[#0a0a0a]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'ONLINE_RAZORPAY'}
                      onChange={() => setPaymentMethod('ONLINE_RAZORPAY')}
                      className="mt-0.5 accent-[#c5a059]"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white text-xs uppercase tracking-wider">
                          Instant Razorpay Online Payment
                        </span>
                        <span className="bg-[#1a1710] border border-[#c5a059]/40 text-[#c5a059] text-[9px] font-bold px-2 py-0.5 uppercase tracking-wider">
                          Instant Dispatch
                        </span>
                      </div>
                      <p className="text-[#888888] text-[11px] mt-1">
                        UPI (GPay, PhonePe, Paytm), Debit/Credit Cards, NetBanking with automated tax invoice.
                      </p>
                    </div>
                  </label>

                  {/* Cash on Delivery */}
                  {grandTotal < 5000 && (
                    <label
                      className={`flex items-start gap-3 p-4 border transition-all cursor-pointer ${
                        paymentMethod === 'COD'
                          ? 'border-[#c5a059] bg-[#141414] shadow-md'
                          : 'border-[#222222] hover:border-[#333333] bg-[#0a0a0a]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'COD'}
                        onChange={() => setPaymentMethod('COD')}
                        className="mt-0.5 accent-[#c5a059]"
                      />
                      <div className="flex-1">
                        <span className="font-bold text-white text-xs uppercase tracking-wider">Cash on Delivery (COD)</span>
                        <p className="text-[#888888] text-[11px] mt-1">
                          Pay cash or UPI directly to Blue Dart delivery agent upon doorstep arrival.
                        </p>
                      </div>
                    </label>
                  )}

                  {/* Institutional PO */}
                  <label
                    className={`flex items-start gap-3 p-4 border transition-all cursor-pointer ${
                      paymentMethod === 'PURCHASE_ORDER'
                        ? 'border-[#c5a059] bg-[#141414] shadow-md'
                        : 'border-[#222222] hover:border-[#333333] bg-[#0a0a0a]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'PURCHASE_ORDER'}
                      onChange={() => setPaymentMethod('PURCHASE_ORDER')}
                      className="mt-0.5 accent-[#c5a059]"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white text-xs uppercase tracking-wider">
                          Institutional Purchase Order / Bank RTGS
                        </span>
                        <span className="bg-[#1a1710] border border-[#c5a059]/40 text-[#c5a059] text-[9px] font-bold px-2 py-0.5 uppercase tracking-wider">
                          B2B Corporate Net-30
                        </span>
                      </div>
                      <p className="text-[#888888] text-[11px] mt-1">
                        Official proforma invoice issued. Direct factory RTGS transfer to GB Pvt. Limited HDFC Current Account.
                      </p>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Order Summary & Confirm */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#0d0d0d] text-white p-6 border border-[#222222] shadow-2xl space-y-4 sticky top-24">
                <h3 className="font-bold text-xs uppercase tracking-widest text-[#c5a059] border-b border-[#1f1f1f] pb-3">
                  Order Summary ({items.length} items)
                </h3>

                {/* Items List */}
                <div className="max-h-60 overflow-y-auto space-y-3 pr-1 text-xs">
                  {items.map((it) => (
                    <div key={it.id} className="flex items-center gap-3 p-2.5 bg-[#141414] border border-[#222222]">
                      <img
                        src={it.product.images[0]}
                        alt={it.product.name}
                        className="w-12 h-12 object-cover shrink-0 border border-[#2a2a2a]"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-white truncate text-xs">{it.product.name}</p>
                        <p className="text-[10px] text-[#888888]">
                          {it.quantity}x • {it.selectedColor}
                        </p>
                      </div>
                      <span className="font-bold text-[#c5a059]">
                        ₹{((it.unitPrice + (it.customizationFeePerUnit || 0)) * it.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Financial Totals */}
                <div className="space-y-2 text-xs border-t border-[#1f1f1f] pt-4 text-[#888888]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-white">₹{subtotal.toLocaleString()}</span>
                  </div>

                  {totalCustomizationFee > 0 && (
                    <div className="flex justify-between text-[#c5a059]">
                      <span>Customization Fee</span>
                      <span>+₹{totalCustomizationFee.toLocaleString()}</span>
                    </div>
                  )}

                  {couponDiscount > 0 && (
                    <div className="flex justify-between text-[#c5a059] font-bold">
                      <span>Coupon ({appliedCoupon?.code})</span>
                      <span>-₹{couponDiscount.toLocaleString()}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="font-semibold text-[#c5a059]">
                      {shippingFee === 0 ? 'FREE Express' : `₹${shippingFee}`}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>GST (18% Invoiced)</span>
                    <span className="font-semibold text-white">₹{gstTax.toLocaleString()}</span>
                  </div>

                  <div className="pt-3 border-t border-[#1f1f1f] flex justify-between items-baseline text-sm">
                    <span className="font-bold text-xs uppercase tracking-wider text-white">Total Amount</span>
                    <span className="text-2xl font-black text-[#c5a059]">
                      ₹{grandTotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Place Order CTA */}
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-4 px-6 bg-[#c5a059] hover:bg-[#dfba73] text-black font-bold text-[10px] uppercase tracking-widest shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>
                    {isProcessing
                      ? 'Confirming Order...'
                      : paymentMethod === 'ONLINE_RAZORPAY'
                      ? `Pay ₹${grandTotal.toLocaleString()} Securely`
                      : 'Authorize Order & Dispatch'}
                  </span>
                </button>

                <p className="text-[10px] text-center text-[#666666]">
                  2-Year Factory Guarantee • Official GST Invoicing Guaranteed
                </p>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
