import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useNotification } from '../../context/NotificationContext';
import {
  Palette,
  Upload,
  Sparkles,
  ShoppingBag,
  Building2,
  CheckCircle2,
  RotateCcw,
  Sliders,
  Layers,
  ArrowRight,
  Eye,
} from 'lucide-react';

interface CustomBagStudioProps {
  onNavigateBulk: () => void;
}

export const CustomBagStudio: React.FC<CustomBagStudioProps> = ({ onNavigateBulk }) => {
  const { addToCart } = useCart();
  const { showToast } = useNotification();

  // Bag Base Model Options
  const bagModels = [
    {
      id: 'custom-pro-backpack',
      name: 'Executive Ergonomic Backpack 28L',
      basePrice: 1499,
      image:
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&auto=format&fit=crop&q=80',
      category: 'Coaching / College',
    },
    {
      id: 'custom-school-bag',
      name: 'Orthopedic Spine Support School Bag 22L',
      basePrice: 1199,
      image:
        'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=900&auto=format&fit=crop&q=80',
      category: 'K-12 Schools',
    },
    {
      id: 'custom-laptop-briefcase',
      name: 'Vegan Leatherette Corporate Messenger 18L',
      basePrice: 1799,
      image:
        'https://images.unsplash.com/photo-1544816155-12df9643f363?w=900&auto=format&fit=crop&q=80',
      category: 'Corporate / Office',
    },
    {
      id: 'custom-travel-duffle',
      name: 'Ballistic Gym & Sports Duffle 38L',
      basePrice: 1399,
      image:
        'https://images.unsplash.com/photo-1577733966973-d680bffd2e80?w=900&auto=format&fit=crop&q=80',
      category: 'Sports & Travel',
    },
  ];

  const colorPalettes = [
    { name: 'Midnight Obsidian', hex: '#0f172a' },
    { name: 'Navy Blue Institute', hex: '#1e3a8a' },
    { name: 'Allen Gold & Ochre', hex: '#d97706' },
    { name: 'Forest Green Academy', hex: '#065f46' },
    { name: 'Crimson Red DPS', hex: '#991b1b' },
    { name: 'Charcoal Titanium', hex: '#334155' },
    { name: 'Tan Vegan Leather', hex: '#92400e' },
  ];

  const sampleLogos = [
    { name: 'Allen Career Insignia', url: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=300&auto=format&fit=crop&q=80' },
    { name: 'DPS School Crest', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&auto=format&fit=crop&q=80' },
    { name: 'TechCorp Emblem', url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=300&auto=format&fit=crop&q=80' },
  ];

  // Studio Configurator State
  const [selectedModel, setSelectedModel] = useState(bagModels[0]);
  const [primaryColor, setPrimaryColor] = useState(colorPalettes[0]);
  const [accentColor, setAccentColor] = useState(colorPalettes[2]);
  const [activeLogoUrl, setActiveLogoUrl] = useState(sampleLogos[0].url);
  const [customLogoInput, setCustomLogoInput] = useState('');
  const [printingMethod, setPrintingMethod] = useState<'embroidery' | 'screen' | 'deboss' | 'digital'>('embroidery');
  const [logoPosition, setLogoPosition] = useState<'center-pocket' | 'top-flap' | 'shoulder-strap'>('center-pocket');
  const [customInstituteText, setCustomInstituteText] = useState('ALLEN CAREER INSTITUTE • KOTA');
  const [quantity, setQuantity] = useState(50);

  // Pricing calculations
  const printFee = printingMethod === 'embroidery' ? 45 : printingMethod === 'deboss' ? 60 : 30;
  const unitPrice = selectedModel.basePrice + printFee;
  const totalCost = unitPrice * quantity;

  const handleApplyCustomLogo = () => {
    if (customLogoInput.trim()) {
      setActiveLogoUrl(customLogoInput.trim());
      showToast('success', 'Logo Loaded', 'Applied custom logo URL to mockup.');
    }
  };

  const handleAddToCart = () => {
    const customProductObj: any = {
      id: `custom-${Date.now()}`,
      name: `Custom ${selectedModel.name} (${customInstituteText})`,
      category: 'Custom Bags',
      sku: `GB-CUST-${Date.now().toString().slice(-4)}`,
      b2cPrice: selectedModel.basePrice * 1.3,
      b2cDiscountPrice: selectedModel.basePrice,
      images: [selectedModel.image],
      rating: 5.0,
      reviewCount: 1,
      stock: 5000,
      lowStockThreshold: 10,
      isCustomizable: true,
      colors: [{ name: `${primaryColor.name} + ${accentColor.name}`, hex: primaryColor.hex }],
      sizes: ['Standard Custom'],
      description: `Custom manufactured bag with ${printingMethod} branding (${customInstituteText}) in ${logoPosition}.`,
      shortDescription: `Custom batch of ${selectedModel.name} with bespoke institute crest.`,
      features: [
        `Custom branding: ${printingMethod.toUpperCase()}`,
        `Logo placement: ${logoPosition}`,
        `Dual-tone color: ${primaryColor.name} & ${accentColor.name}`,
        'Reinforced 42-stitch bar-tack load points',
      ],
      specifications: {
        material: '1000D Ballistic Nylon',
        warranty: '2 Years Factory Guarantee',
        branding: printingMethod,
      },
      b2bPricingSlabs: [
        { minQty: 10, maxQty: 49, pricePerUnit: unitPrice },
        { minQty: 50, maxQty: 99, pricePerUnit: Math.round(unitPrice * 0.85) },
        { minQty: 100, maxQty: null, pricePerUnit: Math.round(unitPrice * 0.75) },
      ],
    };

    addToCart(customProductObj, quantity, {
      color: `${primaryColor.name} / ${accentColor.name}`,
      isCustomized: true,
      customLogoUrl: activeLogoUrl,
      customPrintingType: printingMethod,
      customBrandingPosition: logoPosition,
      customNotes: `Custom text: ${customInstituteText}`,
      customizationFeePerUnit: printFee,
      customPriceOverride: quantity >= 100 ? Math.round(unitPrice * 0.75) : unitPrice,
    });

    showToast('success', 'Custom Bag Added', `${quantity}x custom bags added to your cart.`);
  };

  return (
    <div className="bg-[#0a0a0a] text-[#e5e5e5] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Studio Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#141414] border border-[#c5a059]/40 text-[#c5a059] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em]">
            <Palette className="w-3.5 h-3.5" />
            <span>Interactive Custom Bag Studio</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight text-white">
            Design Your Batch with <span className="italic text-[#c5a059]">Bespoke Crest</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#888888] max-w-xl mx-auto">
            Interactive real-time preview. Select base silhouette, customize colorways, project high-resolution school & corporate insignia, and calibrate production specs.
          </p>
        </div>

        {/* Two Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 6 Cols: Live Interactive Mockup Canvas */}
          <div className="lg:col-span-6 sticky top-24 bg-[#0d0d0d] p-6 border border-[#222222] shadow-2xl space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#c5a059] uppercase tracking-widest text-[10px]">Real-Time CAD Projection</span>
              <span className="text-[#888888] text-[11px] font-mono">{selectedModel.name}</span>
            </div>

            {/* Simulated Dynamic Bag Canvas */}
            <div className="relative h-80 sm:h-96 overflow-hidden bg-[#141414] border border-[#222222] flex items-center justify-center group">
              <img
                src={selectedModel.image}
                alt="Custom Bag Preview"
                className="w-full h-full object-cover opacity-85 transition-all duration-500"
              />

              {/* Color Gradient Overlay simulating body color */}
              <div
                className="absolute inset-0 mix-blend-multiply opacity-40 transition-colors pointer-events-none"
                style={{ backgroundColor: primaryColor.hex }}
              />

              {/* Mockup Branding Badge Position */}
              <div
                className={`absolute transition-all duration-300 z-20 flex flex-col items-center justify-center p-2.5 backdrop-blur-md shadow-2xl border ${
                  printingMethod === 'embroidery'
                    ? 'bg-black/90 border-[#c5a059]/70 shadow-[#c5a059]/20'
                    : printingMethod === 'deboss'
                    ? 'bg-[#181109]/90 border-[#855726] shadow-black'
                    : 'bg-white/95 border-neutral-300 text-black'
                } ${
                  logoPosition === 'center-pocket'
                    ? 'bottom-16 w-48'
                    : logoPosition === 'top-flap'
                    ? 'top-10 w-44'
                    : 'bottom-24 right-8 w-36'
                }`}
              >
                <img
                  src={activeLogoUrl}
                  alt="Institute Logo"
                  className="w-12 h-12 object-contain mb-1"
                />
                <span
                  className={`text-[9px] font-bold text-center uppercase tracking-wider ${
                    printingMethod === 'screen' ? 'text-black' : 'text-[#dfba73]'
                  }`}
                >
                  {customInstituteText}
                </span>
                <span className="text-[7px] text-[#888888] uppercase tracking-widest mt-0.5 font-mono">
                  [{printingMethod.toUpperCase()} EMBED]
                </span>
              </div>

              {/* Piping & Accent indicator */}
              <div
                className="absolute bottom-3 left-3 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-white shadow-md border border-white/20"
                style={{ backgroundColor: accentColor.hex }}
              >
                Accent Piping: {accentColor.name}
              </div>
            </div>

            {/* Spec breakdown on canvas */}
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="bg-[#141414] p-3 border border-[#222222]">
                <span className="text-[9px] text-[#777777] uppercase tracking-wider block">Fabric Base</span>
                <span className="font-bold text-white text-xs">1000D Ballistic</span>
              </div>
              <div className="bg-[#141414] p-3 border border-[#222222]">
                <span className="text-[9px] text-[#777777] uppercase tracking-wider block">Hardware</span>
                <span className="font-bold text-[#c5a059] text-xs">YKK Metal/Nylon</span>
              </div>
              <div className="bg-[#141414] p-3 border border-[#222222]">
                <span className="text-[9px] text-[#777777] uppercase tracking-wider block">Reinforcement</span>
                <span className="font-bold text-white text-xs">42-Bar Tack</span>
              </div>
            </div>
          </div>

          {/* Right 6 Cols: Configurator Controls */}
          <div className="lg:col-span-6 space-y-6">
            {/* 1. Base Model Selector */}
            <div className="bg-[#0d0d0d] p-6 border border-[#222222] space-y-3">
              <h3 className="text-[10px] font-bold text-[#c5a059] uppercase tracking-widest">
                Step 1: Choose Bag Silhouette
              </h3>
              <div className="grid grid-cols-2 gap-2.5">
                {bagModels.map((bm) => (
                  <button
                    key={bm.id}
                    onClick={() => setSelectedModel(bm)}
                    className={`p-3 border text-left transition-all cursor-pointer ${
                      selectedModel.id === bm.id
                        ? 'border-[#c5a059] bg-[#141414] shadow-md'
                        : 'border-[#222222] hover:border-[#333333] bg-[#0a0a0a]'
                    }`}
                  >
                    <p className="font-bold text-xs text-white truncate">{bm.name}</p>
                    <span className="text-[9px] text-[#c5a059] uppercase tracking-wider font-semibold">{bm.category}</span>
                    <p className="text-xs font-bold text-[#888888] mt-1">₹{bm.basePrice}/pc</p>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Color Scheme Selector */}
            <div className="bg-[#0d0d0d] p-6 border border-[#222222] space-y-4">
              <h3 className="text-[10px] font-bold text-[#c5a059] uppercase tracking-widest">
                Step 2: Bag Color & Accent Trim
              </h3>

              <div>
                <label className="block text-xs font-semibold text-[#888888] mb-2">
                  Primary Fabric Color: <strong className="text-white">{primaryColor.name}</strong>
                </label>
                <div className="flex flex-wrap gap-2">
                  {colorPalettes.map((cp, i) => (
                    <button
                      key={i}
                      onClick={() => setPrimaryColor(cp)}
                      className={`w-7 h-7 border-2 transition-all cursor-pointer ${
                        primaryColor.name === cp.name ? 'border-[#c5a059] scale-110 shadow-lg' : 'border-[#333333]'
                      }`}
                      style={{ backgroundColor: cp.hex }}
                      title={cp.name}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#888888] mb-2">
                  Trim / Accent Zipper Color: <strong className="text-white">{accentColor.name}</strong>
                </label>
                <div className="flex flex-wrap gap-2">
                  {colorPalettes.map((cp, i) => (
                    <button
                      key={i}
                      onClick={() => setAccentColor(cp)}
                      className={`w-7 h-7 border-2 transition-all cursor-pointer ${
                        accentColor.name === cp.name ? 'border-[#c5a059] scale-110 shadow-lg' : 'border-[#333333]'
                      }`}
                      style={{ backgroundColor: cp.hex }}
                      title={cp.name}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* 3. Logo & Printing Method */}
            <div className="bg-[#0d0d0d] p-6 border border-[#222222] space-y-4">
              <h3 className="text-[10px] font-bold text-[#c5a059] uppercase tracking-widest">
                Step 3: Logo Branding & Insignia
              </h3>

              <div>
                <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1.5">
                  Institute / Company Name on Bag
                </label>
                <input
                  type="text"
                  value={customInstituteText}
                  onChange={(e) => setCustomInstituteText(e.target.value)}
                  placeholder="e.g. DELHI PUBLIC SCHOOL • GURUGRAM"
                  className="w-full px-3.5 py-2 text-xs bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059] font-bold uppercase tracking-wider"
                />
              </div>

              {/* Sample Logo Picker */}
              <div>
                <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1.5">
                  Select Demo Crest or Paste Image URL
                </label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {sampleLogos.map((s, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveLogoUrl(s.url)}
                      className={`px-3 py-1.5 border text-[10px] uppercase tracking-wider font-bold transition-all cursor-pointer ${
                        activeLogoUrl === s.url
                          ? 'border-[#c5a059] bg-[#141414] text-[#c5a059]'
                          : 'border-[#222222] bg-[#0a0a0a] text-[#888888] hover:text-white'
                      }`}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>

                <div className="flex gap-2">
                  <input
                    type="url"
                    value={customLogoInput}
                    onChange={(e) => setCustomLogoInput(e.target.value)}
                    placeholder="https://... custom logo PNG url"
                    className="flex-1 px-3 py-2 text-xs bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                  />
                  <button
                    onClick={handleApplyCustomLogo}
                    className="px-4 py-2 bg-[#1a1a1a] hover:bg-[#222222] text-[#c5a059] text-[10px] uppercase tracking-widest font-bold border border-[#333333] cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
              </div>

              {/* Branding Technology */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-[10px] text-[#888888] uppercase tracking-wider mb-1 font-bold">Technique</label>
                  <select
                    value={printingMethod}
                    onChange={(e) => setPrintingMethod(e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059] text-xs"
                  >
                    <option value="embroidery">High-Density Embroidery (+₹45/pc)</option>
                    <option value="screen">Multi-Color Screen Print (+₹30/pc)</option>
                    <option value="deboss">Blind Debossed Patch (+₹60/pc)</option>
                    <option value="digital">HD Digital Transfer (+₹35/pc)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] text-[#888888] uppercase tracking-wider mb-1 font-bold">Placement</label>
                  <select
                    value={logoPosition}
                    onChange={(e) => setLogoPosition(e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059] text-xs"
                  >
                    <option value="center-pocket">Front Center Pocket</option>
                    <option value="top-flap">Top Flap Crest</option>
                    <option value="shoulder-strap">Shoulder Strap Placement</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 4. Batch Size & Order Finalization */}
            <div className="bg-[#0d0d0d] p-6 border border-[#222222] space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-[#888888] uppercase tracking-widest font-bold block">Batch Quantity</span>
                  <div className="flex items-center gap-2 mt-1">
                    <input
                      type="number"
                      min="1"
                      max="10000"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-24 px-3 py-1.5 bg-[#141414] border border-[#2a2a2a] text-white text-center font-bold text-sm focus:outline-none focus:border-[#c5a059]"
                    />
                    <span className="text-xs text-[#888888]">units</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[9px] text-[#888888] uppercase tracking-widest font-bold block">
                    Estimated Batch Total
                  </span>
                  <span className="text-2xl font-black text-[#c5a059]">
                    ₹{totalCost.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-[#666666] block font-mono">
                    (₹{unitPrice}/unit net incl. {printingMethod})
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  onClick={handleAddToCart}
                  className="py-3.5 px-4 bg-[#c5a059] hover:bg-[#dfba73] text-black font-bold text-[10px] uppercase tracking-widest shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add Batch to Cart</span>
                </button>

                <button
                  onClick={onNavigateBulk}
                  className="py-3.5 px-4 bg-[#141414] hover:bg-[#1f1f1f] text-[#c5a059] font-bold text-[10px] uppercase tracking-widest border border-[#c5a059]/40 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Building2 className="w-4 h-4 text-[#c5a059]" />
                  <span>Formal B2B Quote</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
