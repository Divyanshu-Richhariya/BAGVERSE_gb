import React, { useState, useEffect } from 'react';
import { Product } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { api } from '../../services/api';
import {
  Building2,
  GraduationCap,
  Briefcase,
  FileCheck,
  Calculator,
  Upload,
  Send,
  Download,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  TrendingDown,
  Layers,
  Clock,
  Package,
} from 'lucide-react';

interface BulkOrderPageProps {
  initialProduct?: Product | null;
  initialQuantity?: number;
  onNavigateDashboardQuotes?: () => void;
}

export const BulkOrderPage: React.FC<BulkOrderPageProps> = ({
  initialProduct,
  initialQuantity = 100,
  onNavigateDashboardQuotes,
}) => {
  const { user, organization, isAuthenticated } = useAuth();
  const { showToast } = useNotification();

  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProductId, setSelectedProductId] = useState<string>(initialProduct?.id || 'prod-02');
  const [targetQuantity, setTargetQuantity] = useState<number>(initialQuantity);
  const [organizationName, setOrganizationName] = useState<string>(
    organization?.name || user?.organizationName || 'Allen Career Institute'
  );
  const [organizationType, setOrganizationType] = useState<string>(
    organization?.type || 'Coaching Institute'
  );
  const [contactName, setContactName] = useState<string>(user?.name || 'Dr. Vivek Agrawal');
  const [contactEmail, setContactEmail] = useState<string>(user?.email || 'admissions@allen-coaching.edu.in');
  const [contactPhone, setContactPhone] = useState<string>(user?.phone || '+91 98765 11223');
  const [gstNumber, setGstNumber] = useState<string>(organization?.gstNumber || '08AAACA5432B1Z3');
  const [city, setCity] = useState<string>(organization?.address?.city || 'Kota');
  const [state, setState] = useState<string>(organization?.address?.state || 'Rajasthan');
  const [logoUrl, setLogoUrl] = useState<string>(
    'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=400&auto=format&fit=crop&q=80'
  );
  const [printingType, setPrintingType] = useState<string>('Screen Printing (Multi-color)');
  const [brandingPosition, setBrandingPosition] = useState<string>('Front Main Pocket');
  const [packagingType, setPackagingType] = useState<string>('Individual Polybag with Barcode');
  const [deliveryDate, setDeliveryDate] = useState<string>('2026-03-25');
  const [specialNotes, setSpecialNotes] = useState<string>(
    'Requires Allen yellow and navy blue combination with reinforced base for 15kg study modules.'
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedQuote, setSubmittedQuote] = useState<any | null>(null);

  useEffect(() => {
    api.getProducts().then((res) => {
      setProducts(res.products);
      if (!initialProduct && res.products.length > 0) {
        setSelectedProductId(res.products[1]?.id || res.products[0].id);
      }
    });
  }, []);

  const activeProduct = products.find((p) => p.id === selectedProductId) || products[0];

  // Dynamic Slab Calculation
  let calculatedUnitPrice = activeProduct ? activeProduct.b2cDiscountPrice : 599;
  if (activeProduct?.b2bPricingSlabs) {
    for (const slab of activeProduct.b2bPricingSlabs) {
      if (targetQuantity >= slab.minQty && (slab.maxQty === null || targetQuantity <= slab.maxQty)) {
        calculatedUnitPrice = slab.pricePerUnit;
        break;
      }
    }
  }

  const customizationCostPerUnit = printingType.includes('Embroidery')
    ? 45
    : printingType.includes('Deboss')
    ? 60
    : 30;

  const effectiveUnitRate = calculatedUnitPrice + customizationCostPerUnit;
  const estimatedSubtotal = effectiveUnitRate * targetQuantity;
  const estimatedGst = Math.round(estimatedSubtotal * 0.18);
  const estimatedGrandTotal = estimatedSubtotal + estimatedGst;

  const handleSubmitQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const payload = {
        userId: user?.id || 'usr-temp',
        userEmail: contactEmail,
        userName: contactName,
        organizationName,
        organizationType,
        items: [
          {
            productId: activeProduct?.id || 'prod-02',
            productName: activeProduct?.name || 'Custom Bag Batch',
            sku: activeProduct?.sku || 'GB-INST-01',
            quantity: targetQuantity,
            unitPrice: calculatedUnitPrice,
            color: activeProduct?.colors[0]?.name || 'Navy Blue',
            customLogoUrl: logoUrl,
            customPrintingType: printingType,
            customBrandingPosition: brandingPosition,
            customPackaging: packagingType,
            customNotes: specialNotes,
            customizationFeePerUnit: customizationCostPerUnit,
          },
        ],
        specialInstructions: `${specialNotes} | Delivery to: ${city}, ${state} | GST: ${gstNumber}`,
      };

      const res = await api.createQuotation(payload);
      setSubmittedQuote(res.quotation);
      showToast(
        'success',
        'Quotation Generated',
        `Quote #${res.quotation.quoteNumber} has been logged for factory review.`
      );
    } catch (err: any) {
      showToast('error', 'Submission Failed', err.message || 'Please check all fields');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#0a0a0a] text-[#e5e5e5] min-h-screen pb-16">
      {/* Header Banner */}
      <div className="bg-[#080808] border-b border-[#222222] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 bg-[#141414] border border-[#c5a059]/40 text-[#c5a059] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em]">
              <Building2 className="w-3.5 h-3.5" />
              <span>Direct Factory B2B Quotation Desk</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight text-white">
              Institutional & Bulk <span className="italic text-[#c5a059]">Quotation Desk</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#888888] leading-relaxed max-w-2xl">
              Engineered for academic institutions, universities, and corporate enterprises. Dynamic volume tier estimations, verified GST input taxation, and precision factory sample validation.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Success Modal / State */}
        {submittedQuote ? (
          <div className="bg-[#0d0d0d] border border-[#222222] p-8 sm:p-12 shadow-2xl max-w-3xl mx-auto text-center space-y-6">
            <div className="w-16 h-16 bg-[#141414] border border-[#c5a059] text-[#c5a059] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest bg-[#1a1710] border border-[#c5a059]/40 text-[#c5a059] px-3 py-1 font-bold">
                QUOTATION ID: {submittedQuote.quoteNumber}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif text-white pt-2">
                Institutional Quotation Generated
              </h2>
              <p className="text-xs text-[#888888] max-w-lg mx-auto leading-relaxed">
                Your request for <span className="font-bold text-white">{submittedQuote.items[0]?.quantity} units</span> of{' '}
                <span className="font-bold text-[#c5a059]">{submittedQuote.items[0]?.productName}</span> for{' '}
                <span className="font-bold text-white">{submittedQuote.organizationName}</span> has been logged. Our senior factory account manager will review the CAD mockup and connect within 4 business hours.
              </p>
            </div>

            {/* Quotation Summary Card */}
            <div className="bg-[#121212] p-6 border border-[#222222] text-left space-y-4 text-xs">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-b border-[#1f1f1f] pb-4">
                <div>
                  <span className="text-[#666666] text-[9px] uppercase tracking-wider font-bold block">Base Rate / Unit</span>
                  <span className="font-bold text-white text-sm">₹{submittedQuote.items[0]?.unitPrice}</span>
                </div>
                <div>
                  <span className="text-[#666666] text-[9px] uppercase tracking-wider font-bold block">Customization</span>
                  <span className="font-bold text-white text-sm">₹{submittedQuote.items[0]?.customizationFeePerUnit}/pc</span>
                </div>
                <div>
                  <span className="text-[#666666] text-[9px] uppercase tracking-wider font-bold block">Est. Tax (18% GST)</span>
                  <span className="font-bold text-white text-sm">₹{submittedQuote.gstTax?.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-[#666666] text-[9px] uppercase tracking-wider font-bold block">Total Est. Quote</span>
                  <span className="font-black text-[#c5a059] text-base">₹{submittedQuote.grandTotal?.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <span className="text-[10px] text-[#777777] uppercase tracking-wider">
                  Status: <strong className="text-[#c5a059] font-bold">{submittedQuote.status}</strong> • Validity: 30 Days
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      alert(`Downloading Official PDF Quotation for ${submittedQuote.quoteNumber}...`);
                    }}
                    className="px-4 py-2.5 bg-[#1a1a1a] hover:bg-[#222222] text-white border border-[#333333] font-bold text-[10px] uppercase tracking-widest flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </button>
                  {onNavigateDashboardQuotes && (
                    <button
                      onClick={onNavigateDashboardQuotes}
                      className="px-4 py-2.5 bg-[#c5a059] hover:bg-[#dfba73] text-black font-bold text-[10px] uppercase tracking-widest cursor-pointer"
                    >
                      View in Dashboard
                    </button>
                  )}
                </div>
              </div>
            </div>

            <button
              onClick={() => setSubmittedQuote(null)}
              className="text-[10px] uppercase tracking-widest font-bold text-[#888888] hover:text-[#c5a059] underline cursor-pointer"
            >
              ← Configure Another Batch Quote
            </button>
          </div>
        ) : (
          /* Main Quotation Configurator Form */
          <form onSubmit={handleSubmitQuote} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left 7 Cols: Specification & Details */}
            <div className="lg:col-span-7 space-y-6">
              {/* 1. Select Model */}
              <div className="bg-[#0d0d0d] p-6 border border-[#222222] shadow-md space-y-4">
                <div className="flex items-center gap-2 border-b border-[#1f1f1f] pb-3">
                  <span className="w-5 h-5 bg-[#161616] border border-[#c5a059]/40 text-[#c5a059] font-bold text-[10px] flex items-center justify-center">
                    1
                  </span>
                  <h3 className="font-bold text-xs uppercase tracking-widest text-white">Select Base Model</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(products || []).slice(0, 6).map((prod) => {
                    const isSelected = selectedProductId === prod.id;
                    return (
                      <div
                        key={prod.id}
                        onClick={() => setSelectedProductId(prod.id)}
                        className={`p-3 border transition-all cursor-pointer flex gap-3 ${
                          isSelected
                            ? 'border-[#c5a059] bg-[#141414]'
                            : 'border-[#222222] bg-[#0a0a0a] hover:border-[#333333]'
                        }`}
                      >
                        <img
                          src={prod.images?.[0] || 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80'}
                          alt={prod.name}
                          className="w-16 h-16 object-cover shrink-0 border border-[#222222]"
                        />
                        <div className="min-w-0">
                          <p className="font-bold text-xs text-white truncate">{prod.name}</p>
                          <span className="text-[9px] text-[#c5a059] bg-[#141414] px-1.5 py-0.5 uppercase tracking-wider font-semibold border border-[#c5a059]/30">
                            {prod.category}
                          </span>
                          <p className="text-xs font-bold text-[#e5e5e5] mt-1">
                            Bulk from ₹{prod.b2bPricingSlabs?.[prod.b2bPricingSlabs.length - 1]?.pricePerUnit || prod.b2cDiscountPrice}/pc
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 2. Quantity & Dynamic Volume Slabs */}
              <div className="bg-[#0d0d0d] p-6 border border-[#222222] shadow-md space-y-4">
                <div className="flex items-center justify-between border-b border-[#1f1f1f] pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 bg-[#161616] border border-[#c5a059]/40 text-[#c5a059] font-bold text-[10px] flex items-center justify-center">
                      2
                    </span>
                    <h3 className="font-bold text-xs uppercase tracking-widest text-white">Target Quantity & Volume Slab</h3>
                  </div>
                  <span className="text-[10px] font-bold text-[#c5a059] bg-[#141414] px-2.5 py-0.5 border border-[#c5a059]/30 uppercase tracking-wider">
                    Active Rate: ₹{calculatedUnitPrice}/pc
                  </span>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-[10px] font-bold text-[#888888] uppercase tracking-wider">Total Volume Units</label>
                    <span className="text-xs text-[#c5a059] font-mono font-bold">{targetQuantity} Bags</span>
                  </div>

                  <input
                    type="range"
                    min="10"
                    max="2000"
                    step="10"
                    value={targetQuantity}
                    onChange={(e) => setTargetQuantity(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-[#222222] appearance-none cursor-pointer accent-[#c5a059]"
                  />

                  {/* Preset Pills */}
                  <div className="flex flex-wrap items-center gap-2 mt-4 text-xs">
                    {[50, 100, 250, 500, 1000, 2000].map((qty) => (
                      <button
                        key={qty}
                        type="button"
                        onClick={() => setTargetQuantity(qty)}
                        className={`px-3 py-1.5 text-[10px] uppercase font-bold tracking-wider transition-colors cursor-pointer border ${
                          targetQuantity === qty
                            ? 'bg-[#c5a059] text-black border-[#c5a059]'
                            : 'bg-[#141414] hover:bg-[#1f1f1f] text-[#888888] hover:text-white border-[#222222]'
                        }`}
                      >
                        {qty} pcs
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3. Branding, Logo & Customization */}
              <div className="bg-[#0d0d0d] p-6 border border-[#222222] shadow-md space-y-4">
                <div className="flex items-center gap-2 border-b border-[#1f1f1f] pb-3">
                  <span className="w-5 h-5 bg-[#161616] border border-[#c5a059]/40 text-[#c5a059] font-bold text-[10px] flex items-center justify-center">
                    3
                  </span>
                  <h3 className="font-bold text-xs uppercase tracking-widest text-white">Bespoke Branding & Personalization</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">Printing Technique</label>
                    <select
                      value={printingType}
                      onChange={(e) => setPrintingType(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    >
                      <option>Screen Printing (Multi-color)</option>
                      <option>High-Density 3D Embroidery (+₹45/pc)</option>
                      <option>Heat Transfer Digital Print (+₹30/pc)</option>
                      <option>Blind Debossed / Laser Engraved (+₹60/pc)</option>
                      <option>Metallic Zinc Badge Attachment (+₹55/pc)</option>
                      <option>None (Plain Blank Bags)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">Branding Position</label>
                    <select
                      value={brandingPosition}
                      onChange={(e) => setBrandingPosition(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    >
                      <option>Front Main Pocket (Standard)</option>
                      <option>Top Flap Centre</option>
                      <option>Right Shoulder Strap</option>
                      <option>Side Water Bottle Panel</option>
                      <option>Dual Positions (Front + Strap)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">
                    Insignia Vector Link / Asset URL
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={logoUrl}
                      onChange={(e) => setLogoUrl(e.target.value)}
                      placeholder="https://example.com/institute-logo.png"
                      className="flex-1 px-3 py-2 text-xs bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setLogoUrl(
                          'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=400&auto=format&fit=crop&q=80'
                        )
                      }
                      className="px-3 py-2 bg-[#141414] hover:bg-[#222222] text-[#c5a059] font-bold text-[10px] uppercase tracking-wider border border-[#2a2a2a] whitespace-nowrap cursor-pointer"
                    >
                      Use Demo Crest
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">Packaging Standard</label>
                    <select
                      value={packagingType}
                      onChange={(e) => setPackagingType(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    >
                      <option>Individual Polybag with Barcode</option>
                      <option>Master Bulk Carton (25 pcs/carton)</option>
                      <option>Premium Hard Gift Box with Ribbon (+₹80/pc)</option>
                      <option>Eco Cotton Drawstring Dustbag (+₹40/pc)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">Target Dispatch Date</label>
                    <input
                      type="date"
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">
                    Fabric, Lining & Pantone Specifics
                  </label>
                  <textarea
                    rows={2}
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                    placeholder="e.g. Needs Allen yellow piping, extra padding on base, student roll number slot..."
                    className="w-full px-3 py-2 text-xs bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                  />
                </div>
              </div>

              {/* 4. Organization & Procurement Contact */}
              <div className="bg-[#0d0d0d] p-6 border border-[#222222] shadow-md space-y-4">
                <div className="flex items-center gap-2 border-b border-[#1f1f1f] pb-3">
                  <span className="w-5 h-5 bg-[#161616] border border-[#c5a059]/40 text-[#c5a059] font-bold text-[10px] flex items-center justify-center">
                    4
                  </span>
                  <h3 className="font-bold text-xs uppercase tracking-widest text-white">Entity & Procurement Credentials</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">Organization / Institute *</label>
                    <input
                      type="text"
                      required
                      value={organizationName}
                      onChange={(e) => setOrganizationName(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">Entity Type</label>
                    <select
                      value={organizationType}
                      onChange={(e) => setOrganizationType(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    >
                      <option>Coaching Institute</option>
                      <option>School</option>
                      <option>College / University</option>
                      <option>Corporate</option>
                      <option>NGO</option>
                      <option>Distributor</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">Authorized Contact Name *</label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">Official Email Address *</label>
                    <input
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">WhatsApp / Phone *</label>
                    <input
                      type="tel"
                      required
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">GSTIN (For Tax Credit)</label>
                    <input
                      type="text"
                      value={gstNumber}
                      onChange={(e) => setGstNumber(e.target.value)}
                      placeholder="08AAACA5432B1Z3"
                      className="w-full px-3 py-2 text-xs bg-[#141414] border border-[#2a2a2a] text-white uppercase focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">Delivery City</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">State</label>
                    <input
                      type="text"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Real-time Quotation Cost Summary & Submit */}
            <div className="lg:col-span-5 space-y-6">
              <div className="sticky top-24 bg-[#0d0d0d] text-white p-6 border border-[#222222] shadow-2xl space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-[#c5a059] text-[10px] font-bold uppercase tracking-widest mb-1">
                    <Calculator className="w-3.5 h-3.5" />
                    <span>Real-Time Actuarial Engine</span>
                  </div>
                  <h3 className="text-xl font-serif text-white">Quotation Breakdown</h3>
                  <p className="text-xs text-[#888888]">Model: {activeProduct?.name}</p>
                </div>

                {/* Selected Model Preview Card */}
                <div className="p-3 bg-[#141414] border border-[#222222] flex items-center gap-3">
                  <img
                    src={activeProduct?.images[0]}
                    alt={activeProduct?.name}
                    className="w-14 h-14 object-cover shrink-0 border border-[#2a2a2a]"
                  />
                  <div className="min-w-0">
                    <p className="font-bold text-xs text-white truncate">{activeProduct?.name}</p>
                    <p className="text-[10px] text-[#777777]">SKU: {activeProduct?.sku}</p>
                    <p className="text-xs font-bold text-[#c5a059] mt-0.5">{targetQuantity} Units</p>
                  </div>
                </div>

                {/* Pricing Line Items */}
                <div className="space-y-2.5 text-xs border-t border-[#1f1f1f] pt-4">
                  <div className="flex justify-between text-[#888888]">
                    <span>Base Tier Factory Rate ({targetQuantity} pcs)</span>
                    <span className="font-semibold text-white">₹{(calculatedUnitPrice * targetQuantity).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[#888888]">
                    <span>Customization ({printingType.split(' ')[0]})</span>
                    <span className="font-semibold text-white">₹{(customizationCostPerUnit * targetQuantity).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[#888888]">
                    <span>Freight & Transport (Pan-India)</span>
                    <span className="font-bold text-[#c5a059]">Included (Free FTL)</span>
                  </div>
                  <div className="flex justify-between text-[#888888]">
                    <span>GST (18% Input Tax)</span>
                    <span className="font-semibold text-white">₹{estimatedGst.toLocaleString()}</span>
                  </div>

                  <div className="pt-4 border-t border-[#1f1f1f] flex justify-between items-baseline">
                    <div>
                      <span className="text-[9px] text-[#888888] uppercase tracking-widest font-bold block">Estimated Total</span>
                      <span className="text-[10px] text-[#666666] font-medium">₹{effectiveUnitRate}/unit net</span>
                    </div>
                    <span className="text-2xl font-black text-[#c5a059]">
                      ₹{estimatedGrandTotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 bg-[#c5a059] hover:bg-[#dfba73] text-black font-bold text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-md"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Generating Official Quote...' : 'Submit Official B2B Quote'}</span>
                </button>

                {/* Trust Points */}
                <div className="pt-3 text-[10px] text-[#777777] space-y-2 border-t border-[#1f1f1f]">
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a059] shrink-0" />
                    <span>Official GST Tax Invoice Generated</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a059] shrink-0" />
                    <span>Free Physical Prototype Shipped (for 100+ units)</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a059] shrink-0" />
                    <span>Direct Factory Hotline: +91 98765 43210</span>
                  </p>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
