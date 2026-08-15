import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import {
  ShoppingBag,
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  Tag,
  Sparkles,
  ShieldCheck,
  Building2,
} from 'lucide-react';

interface CartDrawerProps {
  onProceedCheckout: () => void;
  onNavigateBulk: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  onProceedCheckout,
  onNavigateBulk,
}) => {
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    subtotal,
    totalCustomizationFee,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    couponDiscount,
    shippingFee,
    gstTax,
    grandTotal,
    totalItemsCount,
  } = useCart();
  const { isB2B } = useAuth();

  const [couponCode, setCouponCode] = useState('');
  const [couponMessage, setCouponMessage] = useState<{ text: string; success: boolean } | null>(null);
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);

  if (!isCartOpen) return null;

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    setIsApplyingCoupon(true);
    const res = await applyCoupon(couponCode.trim(), isB2B ? 'B2B' : 'B2C');
    setCouponMessage({ text: res.message, success: res.success });
    setIsApplyingCoupon(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0d0d0d] text-[#e5e5e5] border-l border-[#222222] shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-5 bg-[#080808] border-b border-[#222222] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-[#141414] border border-[#c5a059] text-[#c5a059] flex items-center justify-center font-bold">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-serif italic font-bold text-sm text-white">Your Atelier Cart</h2>
                <p className="text-[10px] text-[#888888] uppercase tracking-wider">
                  {totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'} in batch
                </p>
              </div>
            </div>

            <button
              onClick={closeCart}
              className="p-1.5 text-[#888888] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator for B2C */}
          <div className="bg-[#111111] px-5 py-3 border-b border-[#222222] text-xs">
            {subtotal >= 1499 ? (
              <p className="font-bold text-[#c5a059] flex items-center gap-1.5 text-xs">
                <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Complimentary Express Shipping Unlocked across India.</span>
              </p>
            ) : (
              <div className="space-y-1.5">
                <p className="text-[#aaaaaa] text-[11px]">
                  Add <strong className="text-white">₹{1499 - subtotal}</strong> more for <strong className="text-[#c5a059]">Complimentary Delivery</strong>
                </p>
                <div className="w-full bg-[#1c1c1c] h-1.5 overflow-hidden">
                  <div
                    className="bg-[#c5a059] h-full transition-all duration-300"
                    style={{ width: `${Math.min(100, (subtotal / 1499) * 100)}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 bg-[#141414] border border-[#2a2a2a] text-[#c5a059] flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-serif italic font-bold text-base text-white">Your cart is empty</h3>
                  <p className="text-xs text-[#888888] mt-1 max-w-xs mx-auto">
                    Explore our ballistic backpacks, institutional collections, and bespoke bag studio.
                  </p>
                </div>
                <button
                  onClick={closeCart}
                  className="px-6 py-3 bg-[#c5a059] hover:bg-[#dfba73] text-black font-bold text-[10px] uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Start Exploring Bags
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 bg-[#111111] border border-[#222222] flex gap-3 relative"
                >
                  <img
                    src={item.product.images?.[0] || 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80'}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover shrink-0 bg-[#161616] border border-[#2a2a2a]"
                  />

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-start justify-between gap-1">
                      <h4 className="font-serif font-bold text-xs text-white truncate">{item.product.name}</h4>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-[#666666] hover:text-rose-400 p-1 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 text-[11px] text-[#888888]">
                      <span>Color: {item.selectedColor}</span>
                      <span>•</span>
                      <span>Size: {item.selectedSize}</span>
                    </div>

                    {item.isCustomized && (
                      <div className="inline-flex items-center gap-1 bg-[#141414] text-[#c5a059] text-[9px] font-bold px-2 py-0.5 border border-[#c5a059]/40 uppercase tracking-wider">
                        <Sparkles className="w-3 h-3" />
                        <span>Bespoke Crest ({item.customPrintingType || 'Embroidery'})</span>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-1">
                      {/* Stepper */}
                      <div className="flex items-center border border-[#2a2a2a] bg-[#141414]">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 flex items-center justify-center text-[#aaaaaa] hover:text-white hover:bg-[#222222] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-bold text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center text-[#aaaaaa] hover:text-white hover:bg-[#222222] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-bold text-[#c5a059]">
                          ₹{((item.unitPrice + (item.customizationFeePerUnit || 0)) * item.quantity).toLocaleString()}
                        </span>
                        {item.quantity > 1 && (
                          <span className="text-[10px] text-[#666666] block">
                            (₹{item.unitPrice}/unit)
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Pricing & Checkout */}
          {items.length > 0 && (
            <div className="p-5 bg-[#0a0a0a] border-t border-[#222222] space-y-3 text-xs">
              {/* Coupon Form */}
              <div>
                {appliedCoupon ? (
                  <div className="flex items-center justify-between p-2.5 bg-[#141414] border border-[#c5a059]/40 text-[#c5a059] text-xs">
                    <div className="flex items-center gap-2">
                      <Tag className="w-3.5 h-3.5 text-[#c5a059]" />
                      <div>
                        <span className="font-bold font-mono tracking-wider">{appliedCoupon.code}</span>
                        <span className="text-[10px] text-[#aaaaaa] block">
                          {appliedCoupon.description} (-₹{appliedCoupon.discount})
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-xs text-rose-400 hover:underline font-bold cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      placeholder="COUPON: GBNEW10, BULK100"
                      className="flex-1 px-3 py-2 text-xs bg-[#141414] border border-[#2a2a2a] text-white uppercase focus:outline-none focus:border-[#c5a059]"
                    />
                    <button
                      type="submit"
                      disabled={isApplyingCoupon}
                      className="px-4 py-2 bg-[#1c1c1c] hover:bg-[#252525] border border-[#333333] hover:border-[#c5a059] text-white text-[10px] uppercase font-bold tracking-wider cursor-pointer"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {couponMessage && (
                  <p
                    className={`text-[10px] mt-1 ${
                      couponMessage.success ? 'text-[#c5a059] font-bold' : 'text-rose-400'
                    }`}
                  >
                    {couponMessage.text}
                  </p>
                )}
              </div>

              {/* Line items */}
              <div className="space-y-1.5 pt-2 border-t border-[#1f1f1f] text-[#aaaaaa]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-white">₹{subtotal.toLocaleString()}</span>
                </div>

                {totalCustomizationFee > 0 && (
                  <div className="flex justify-between text-[#c5a059]">
                    <span>Custom Logo Embroidery</span>
                    <span className="font-semibold">+₹{totalCustomizationFee.toLocaleString()}</span>
                  </div>
                )}

                {couponDiscount > 0 && (
                  <div className="flex justify-between text-[#c5a059] font-bold">
                    <span>Coupon Concession</span>
                    <span>-₹{couponDiscount.toLocaleString()}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Shipping Fee</span>
                  <span className="font-semibold text-white">
                    {shippingFee === 0 ? <strong className="text-[#c5a059]">FREE</strong> : `₹${shippingFee}`}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>GST (18% Invoiced)</span>
                  <span className="font-semibold text-white">₹{gstTax.toLocaleString()}</span>
                </div>

                <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-[#1f1f1f]">
                  <span>Grand Total</span>
                  <span className="text-base text-[#c5a059]">₹{grandTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => {
                  closeCart();
                  onProceedCheckout();
                }}
                className="w-full py-3.5 px-4 bg-[#c5a059] hover:bg-[#dfba73] text-black font-bold text-[10px] uppercase tracking-widest transition-all flex items-center justify-between group cursor-pointer shadow-lg"
              >
                <span>Proceed to Secure Invoicing</span>
                <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
