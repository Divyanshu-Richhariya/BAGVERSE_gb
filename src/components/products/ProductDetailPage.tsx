import React, { useState, useEffect } from 'react';
import { Product, Review } from '../../types';
import { useCart } from '../../context/CartContext';
import { useNotification } from '../../context/NotificationContext';
import { api } from '../../services/api';
import {
  Star,
  ShoppingBag,
  Building2,
  Heart,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  ArrowLeft,
  Check,
  Layers,
  FileText,
  MessageSquare,
  Send,
  Plus,
  Minus,
  Award,
} from 'lucide-react';

interface ProductDetailPageProps {
  productId: string;
  onBack: () => void;
  onRequestQuote?: (product: Product, quantity?: number) => void;
  onInstantCheckout?: () => void;
  onNavigateBulk?: () => void;
  onNavigateStudio?: () => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  productId,
  onBack,
  onRequestQuote,
  onInstantCheckout,
  onNavigateBulk,
  onNavigateStudio,
}) => {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const { showToast } = useNotification();

  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [pricingMode, setPricingMode] = useState<'b2c' | 'b2b'>('b2c');
  const [activeTab, setActiveTab] = useState<'features' | 'specs' | 'b2b-slabs' | 'reviews'>('features');
  const [isLoading, setIsLoading] = useState(true);

  // Review Form
  const [newRating, setNewRating] = useState(5);
  const [newTitle, setNewTitle] = useState('');
  const [newComment, setNewComment] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  useEffect(() => {
    loadProduct();
  }, [productId]);

  const loadProduct = async () => {
    setIsLoading(true);
    try {
      const prod = await api.getProduct(productId);
      setProduct(prod);
      setSelectedImage(prod.images[0] || '');
      setSelectedColor(prod.colors[0]?.name || '');
      setSelectedSize(prod.sizes[0] || 'Standard');
      const revs = await api.getReviews(prod.id);
      setReviews(revs);
    } catch (err: any) {
      showToast('error', 'Error', 'Failed to load product details');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="w-10 h-10 border-2 border-[#222222] border-t-[#c5a059] rounded-full animate-spin mx-auto mb-4" />
        <p className="text-xs uppercase tracking-widest text-[#888888]">Loading Specifications...</p>
      </div>
    );
  }

  // Calculate dynamic unit price based on current quantity
  let currentUnitPrice = product.b2cDiscountPrice;
  if (product.b2bPricingSlabs && product.b2bPricingSlabs.length) {
    for (const slab of product.b2bPricingSlabs) {
      if (quantity >= slab.minQty && (slab.maxQty === null || quantity <= slab.maxQty)) {
        currentUnitPrice = slab.pricePerUnit;
        break;
      }
    }
  }

  const isLiked = isInWishlist(product.id);
  const subtotal = currentUnitPrice * quantity;

  const handleAddToCart = () => {
    addToCart(product, quantity, {
      color: selectedColor,
      size: selectedSize,
      customPriceOverride: currentUnitPrice,
    });
    showToast('success', 'Added to Cart', `${quantity}x ${product.name} added to cart.`);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, {
      color: selectedColor,
      size: selectedSize,
      customPriceOverride: currentUnitPrice,
    });
    if (onInstantCheckout) {
      onInstantCheckout();
    } else if (onNavigateBulk) {
      onNavigateBulk();
    }
  };

  const handleQuoteClick = () => {
    if (onRequestQuote) {
      onRequestQuote(product, quantity >= 10 ? quantity : 100);
    } else if (onNavigateBulk) {
      onNavigateBulk();
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment) return;
    setIsSubmittingReview(true);
    try {
      const created = await api.createReview({
        productId: product.id,
        userName: newAuthor || 'Verified Buyer',
        rating: newRating,
        title: newTitle || 'Excellent Bag',
        comment: newComment,
      });
      setReviews([created, ...reviews]);
      setNewComment('');
      setNewTitle('');
      showToast('success', 'Review Published', 'Thank you for your feedback!');
    } catch (err: any) {
      showToast('error', 'Error', 'Failed to submit review');
    } finally {
      setIsSubmittingReview(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 bg-[#0a0a0a] text-[#e5e5e5]">
      {/* Back Navigation Bar */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#888888] hover:text-[#c5a059] mb-8 bg-[#111111] hover:bg-[#161616] px-4 py-2 border border-[#222222] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Return to Catalogue</span>
      </button>

      {/* Main Product Top Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column: Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative h-96 sm:h-[480px] overflow-hidden bg-[#0d0d0d] border border-[#222222] shadow-2xl">
            <img
              src={selectedImage}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-300"
            />

            {product.isCustomizable && (
              <span className="absolute top-4 left-4 bg-[#141414] border border-[#c5a059]/40 text-[#c5a059] text-[9px] font-bold px-3 py-1 tracking-widest uppercase">
                Bespoke Branding Available
              </span>
            )}

            <button
              onClick={() => toggleWishlist(product)}
              className={`absolute top-4 right-4 p-3 backdrop-blur-xs transition-colors border cursor-pointer ${
                isLiked
                  ? 'bg-[#1a1a1a] border-[#c5a059] text-[#c5a059]'
                  : 'bg-black/60 border-[#222222] text-[#888888] hover:text-[#c5a059] hover:border-[#c5a059]'
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-[#c5a059]' : ''}`} />
            </button>
          </div>

          {/* Thumbnails list */}
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            {(product.images || []).map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(img)}
                className={`w-20 h-20 overflow-hidden border shrink-0 transition-all cursor-pointer ${
                  selectedImage === img
                    ? 'border-[#c5a059] opacity-100'
                    : 'border-[#222222] opacity-50 hover:opacity-100'
                }`}
              >
                <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          {/* Trust Guarantees */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#1f1f1f] text-center">
            <div className="p-4 bg-[#0d0d0d] border border-[#1f1f1f]">
              <ShieldCheck className="w-5 h-5 text-[#c5a059] mx-auto mb-2" />
              <p className="font-bold text-xs uppercase tracking-wider text-white">2-Year Warranty</p>
              <p className="text-[10px] text-[#777777] mt-0.5">Zipper & Stitching Assured</p>
            </div>
            <div className="p-4 bg-[#0d0d0d] border border-[#1f1f1f]">
              <Truck className="w-5 h-5 text-[#c5a059] mx-auto mb-2" />
              <p className="font-bold text-xs uppercase tracking-wider text-white">Express Freight</p>
              <p className="text-[10px] text-[#777777] mt-0.5">Direct Factory Logistics</p>
            </div>
            <div className="p-4 bg-[#0d0d0d] border border-[#1f1f1f]">
              <Award className="w-5 h-5 text-[#c5a059] mx-auto mb-2" />
              <p className="font-bold text-xs uppercase tracking-wider text-white">100% In-House</p>
              <p className="text-[10px] text-[#777777] mt-0.5">Gurugram Manufacturing Hub</p>
            </div>
          </div>
        </div>

        {/* Right Column: Pricing & Purchase Configurator */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[10px] font-bold text-[#c5a059] bg-[#141414] px-2.5 py-1 uppercase tracking-widest border border-[#c5a059]/30">
                {product.category}
              </span>
              <span className="text-[11px] font-mono text-[#777777]">SKU: {product.sku}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-serif text-white tracking-tight leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-3 mt-3">
              <div className="flex items-center gap-1 text-[#c5a059]">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < Math.floor(product.rating) ? 'fill-[#c5a059] text-[#c5a059]' : 'text-[#333333]'
                    }`}
                  />
                ))}
              </div>
              <span className="font-bold text-xs text-white">{product.rating}</span>
              <span className="text-xs text-[#777777]">({product.reviewCount} verified reviews)</span>
            </div>
          </div>

          {/* Pricing Tabs (Retail B2C vs Institutional Wholesale B2B) */}
          <div className="bg-[#111111] p-1 border border-[#222222] flex text-[10px] font-bold uppercase tracking-wider">
            <button
              onClick={() => setPricingMode('b2c')}
              className={`flex-1 py-2.5 transition-all cursor-pointer ${
                pricingMode === 'b2c' ? 'bg-[#1c1c1c] text-[#c5a059] border border-[#c5a059]/40' : 'text-[#777777] hover:text-white'
              }`}
            >
              Retail Purchase (1–9 Units)
            </button>
            <button
              onClick={() => setPricingMode('b2b')}
              className={`flex-1 py-2.5 transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                pricingMode === 'b2b'
                  ? 'bg-[#c5a059] text-black font-black'
                  : 'text-[#888888] hover:text-[#c5a059]'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Institutional Slabs</span>
            </button>
          </div>

          {/* Dynamic Price Box */}
          <div className="p-6 bg-[#0d0d0d] text-white border border-[#222222] shadow-xl">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-[10px] text-[#888888] uppercase tracking-widest font-semibold">Active Unit Price</span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl font-black text-[#c5a059]">
                    ₹{currentUnitPrice.toLocaleString()}
                  </span>
                  <span className="text-xs text-[#666666] line-through">
                    ₹{product.b2cPrice.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-[#888888] uppercase tracking-widest font-semibold">Estimated Total</span>
                <p className="text-2xl font-black text-white">₹{subtotal.toLocaleString()}</p>
                <span className="text-[9px] text-[#777777]">+ 18% GST at invoice generation</span>
              </div>
            </div>

            {quantity >= 10 && (
              <div className="mt-4 pt-3 border-t border-[#1f1f1f] flex items-center gap-1.5 text-xs text-[#c5a059] font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Tier volume rate applied! You save ₹{(product.b2cDiscountPrice - currentUnitPrice) * quantity}</span>
              </div>
            )}
          </div>

          {/* Color Selector */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-[10px] font-bold text-[#888888] uppercase tracking-[0.15em]">
                Select Finish: <span className="text-white font-extrabold">{selectedColor}</span>
              </label>
              <span className="text-[10px] text-[#c5a059] uppercase font-bold tracking-wider">In Stock ({product.stock} units)</span>
            </div>
            <div className="flex items-center gap-2.5 flex-wrap">
              {(product.colors || []).map((c, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedColor(c.name)}
                  className={`flex items-center gap-2 px-3 py-2 border text-xs font-semibold transition-all cursor-pointer ${
                    selectedColor === c.name
                      ? 'border-[#c5a059] bg-[#161616] text-[#c5a059]'
                      : 'border-[#222222] text-[#888888] hover:border-[#444444]'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/50"
                    style={{ backgroundColor: c.hex }}
                  />
                  <span>{c.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          {product.sizes && product.sizes.length > 1 && (
            <div>
              <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-[0.15em] mb-2">
                Select Capacity / Dimension
              </label>
              <div className="flex items-center gap-2">
                {(product.sizes || []).map((s, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedSize(s)}
                    className={`px-4 py-2 text-xs font-bold border transition-all cursor-pointer ${
                      selectedSize === s
                        ? 'border-[#c5a059] bg-[#c5a059] text-black'
                        : 'border-[#222222] text-[#888888] hover:border-[#444444]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Selector */}
          <div>
            <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-[0.15em] mb-2">
              Order Quantity
            </label>
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center border border-[#2a2a2a] bg-[#111111] p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-9 h-9 hover:bg-[#1a1a1a] flex items-center justify-center text-[#888888] hover:text-white cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <input
                  type="number"
                  min="1"
                  max="10000"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-16 text-center font-bold text-sm text-white bg-transparent focus:outline-none"
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-9 h-9 hover:bg-[#1a1a1a] flex items-center justify-center text-[#888888] hover:text-white cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Quick Bulk Presets */}
              <div className="flex items-center gap-1.5 text-xs">
                <button
                  onClick={() => setQuantity(25)}
                  className="px-3 py-2 bg-[#141414] hover:bg-[#222222] text-[#cccccc] font-bold border border-[#222222] cursor-pointer text-[10px] uppercase"
                >
                  25 pcs
                </button>
                <button
                  onClick={() => setQuantity(100)}
                  className="px-3 py-2 bg-[#141414] hover:bg-[#222222] text-[#cccccc] font-bold border border-[#222222] cursor-pointer text-[10px] uppercase"
                >
                  100 pcs
                </button>
                <button
                  onClick={() => setQuantity(500)}
                  className="px-3 py-2 bg-[#1a1710] hover:bg-[#262015] text-[#c5a059] font-bold border border-[#c5a059]/40 cursor-pointer text-[10px] uppercase"
                >
                  500 pcs
                </button>
              </div>
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="space-y-3 pt-2">
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleAddToCart}
                className="py-3.5 px-4 bg-[#141414] hover:bg-[#1c1c1c] text-white font-bold text-[10px] uppercase tracking-widest border border-[#2a2a2a] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Add to Cart</span>
              </button>

              <button
                onClick={handleBuyNow}
                className="py-3.5 px-4 bg-[#c5a059] hover:bg-[#dfba73] text-black font-bold text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <span>Direct Purchase</span>
              </button>
            </div>

            {/* B2B Quotation Button */}
            <button
              onClick={handleQuoteClick}
              className="w-full py-3.5 px-4 bg-[#0d0d0d] hover:bg-[#141414] text-[#c5a059] font-bold text-[10px] uppercase tracking-widest border border-[#c5a059]/40 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Building2 className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Request Institutional Quote & Custom Branding</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs Section: Features, Specs, Volume Slabs, Reviews */}
      <div className="mt-16 pt-8 border-t border-[#1f1f1f]">
        <div className="flex border-b border-[#222222] gap-6 overflow-x-auto text-[10px] font-bold uppercase tracking-[0.2em] pb-px">
          <button
            onClick={() => setActiveTab('features')}
            className={`pb-3 transition-colors border-b-2 cursor-pointer ${
              activeTab === 'features' ? 'border-[#c5a059] text-[#c5a059]' : 'border-transparent text-[#777777] hover:text-white'
            }`}
          >
            Features & Engineering
          </button>
          <button
            onClick={() => setActiveTab('specs')}
            className={`pb-3 transition-colors border-b-2 cursor-pointer ${
              activeTab === 'specs' ? 'border-[#c5a059] text-[#c5a059]' : 'border-transparent text-[#777777] hover:text-white'
            }`}
          >
            Technical Specifications
          </button>
          <button
            onClick={() => setActiveTab('b2b-slabs')}
            className={`pb-3 transition-colors border-b-2 cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'b2b-slabs' ? 'border-[#c5a059] text-[#c5a059]' : 'border-transparent text-[#777777] hover:text-white'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Volume Pricing Slabs</span>
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-3 transition-colors border-b-2 cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'reviews' ? 'border-[#c5a059] text-[#c5a059]' : 'border-transparent text-[#777777] hover:text-white'
            }`}
          >
            <span>Verified Reviews ({reviews.length})</span>
          </button>
        </div>

        {/* Tab Contents */}
        <div className="py-8">
          {activeTab === 'features' && (
            <div className="space-y-6 max-w-3xl">
              <p className="text-sm text-[#a0a0a0] leading-relaxed font-normal">{product.description}</p>
              <div className="space-y-3">
                <h4 className="font-bold text-xs uppercase tracking-widest text-[#c5a059]">Functional Attributes</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-[#cccccc]">
                  {(product.features || []).map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 p-3.5 bg-[#0d0d0d] border border-[#1f1f1f]">
                      <Check className="w-4 h-4 text-[#c5a059] shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="max-w-2xl bg-[#0d0d0d] border border-[#222222] overflow-hidden shadow-xs">
              <div className="divide-y divide-[#1f1f1f] text-xs">
                {product.specifications ? Object.entries(product.specifications).map(([key, val], idx) => (
                  <div key={idx} className="grid grid-cols-3 p-4 hover:bg-[#141414] transition-colors">
                    <span className="font-bold text-[#777777] uppercase text-[10px] tracking-wider">
                      {key.replace(/([A-Z])/g, ' $1')}
                    </span>
                    <span className="col-span-2 font-medium text-white">
                      {typeof val === 'boolean' ? (val ? 'Yes' : 'No') : String(val)}
                    </span>
                  </div>
                )) : null}
              </div>
            </div>
          )}

          {activeTab === 'b2b-slabs' && (
            <div className="max-w-3xl space-y-6">
              <div className="bg-[#12100a] p-5 border border-[#c5a059]/30 text-xs">
                <h4 className="font-bold text-[#c5a059] text-xs uppercase tracking-widest mb-1">
                  GB Pvt. Limited Direct Factory Pricing Slabs
                </h4>
                <p className="text-[#a09070] leading-relaxed">
                  Our manufacturing capacity passes scale efficiencies directly to institutions, educational centres, and corporate partners. Custom embroidery and GST billing included.
                </p>
              </div>

              <div className="border border-[#222222] overflow-hidden bg-[#0d0d0d]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#141414] text-[#888888] uppercase text-[10px] tracking-wider border-b border-[#222222]">
                    <tr>
                      <th className="p-3.5">Volume Tier</th>
                      <th className="p-3.5">Unit Rate</th>
                      <th className="p-3.5">Effective Margin</th>
                      <th className="p-3.5">Bespoke Branding</th>
                      <th className="p-3.5">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1a1a1a]">
                    {product.b2bPricingSlabs?.map((slab, i) => (
                      <tr key={i} className="hover:bg-[#141414] transition-colors">
                        <td className="p-3.5 font-bold text-white">
                          {slab.minQty} {slab.maxQty ? `to ${slab.maxQty} Units` : '+ Units'}
                        </td>
                        <td className="p-3.5 font-black text-[#c5a059] text-sm">
                          ₹{slab.pricePerUnit.toLocaleString()}
                        </td>
                        <td className="p-3.5 text-[#888888]">
                          {Math.round(((product.b2cPrice - slab.pricePerUnit) / product.b2cPrice) * 100)}% Advantage
                        </td>
                        <td className="p-3.5 text-[#777777]">
                          {slab.minQty >= 50 ? 'Included' : '+ ₹35/unit'}
                        </td>
                        <td className="p-3.5">
                          <button
                            onClick={() => {
                              setQuantity(slab.minQty);
                              if (onRequestQuote) {
                                onRequestQuote(product, slab.minQty);
                              } else if (onNavigateBulk) {
                                onNavigateBulk();
                              }
                            }}
                            className="text-[10px] uppercase font-bold text-[#c5a059] hover:underline cursor-pointer"
                          >
                            Select Slab
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Existing Reviews List */}
              <div className="lg:col-span-7 space-y-4">
                {(reviews || []).length === 0 ? (
                  <p className="text-xs text-[#777777]">No reviews registered yet. Be the first to share your evaluation.</p>
                ) : (
                  (reviews || []).map((rev) => (
                    <div key={rev.id} className="p-4 bg-[#0d0d0d] border border-[#1f1f1f] space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-[#c5a059]">
                          {[...Array(Math.max(0, Math.min(5, rev.rating || 5)))].map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-[#c5a059]" />
                          ))}
                        </div>
                        <span className="text-[10px] text-[#666666]">
                          {new Date(rev.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <h5 className="font-bold text-xs text-white">{rev.title}</h5>
                      <p className="text-xs text-[#a0a0a0] leading-relaxed">{rev.comment}</p>
                      <div className="flex items-center gap-2 pt-1">
                        <span className="text-[11px] font-bold text-[#c5a059]">{rev.userName}</span>
                        {rev.verifiedPurchase && (
                          <span className="text-[9px] text-[#888888] bg-[#141414] px-1.5 py-0.5 uppercase tracking-wider border border-[#222222]">
                            Verified Procurement
                          </span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Submit Review Form */}
              <div className="lg:col-span-5 bg-[#0d0d0d] p-6 border border-[#222222] shadow-md">
                <h4 className="font-bold text-xs uppercase tracking-widest text-[#c5a059] mb-4 flex items-center gap-2">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Submit Client Review</span>
                </h4>
                <form onSubmit={handleReviewSubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">Your Name / Title</label>
                    <input
                      type="text"
                      required
                      value={newAuthor}
                      onChange={(e) => setNewAuthor(e.target.value)}
                      placeholder="e.g. Rahul S."
                      className="w-full px-3 py-2 text-xs bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">Rating</label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewRating(star)}
                          className="p-1 cursor-pointer"
                        >
                          <Star
                            className={`w-4 h-4 ${
                              star <= newRating ? 'fill-[#c5a059] text-[#c5a059]' : 'text-[#333333]'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">Headline</label>
                    <input
                      type="text"
                      required
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="e.g. Exceptional Build Standard"
                      className="w-full px-3 py-2 text-xs bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-1">Evaluation Details</label>
                    <textarea
                      required
                      rows={3}
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Share feedback on materials, seam durability, and ergonomic fit..."
                      className="w-full px-3 py-2 text-xs bg-[#141414] border border-[#2a2a2a] text-white focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmittingReview}
                    className="w-full py-3 px-4 bg-[#c5a059] hover:bg-[#dfba73] text-black font-bold text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Post Review</span>
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
