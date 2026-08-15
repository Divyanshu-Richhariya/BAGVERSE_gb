import React from 'react';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { useNotification } from '../../context/NotificationContext';
import {
  Star,
  Heart,
  ShoppingBag,
  Building2,
  Check,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onOpenDetail?: (productId: string) => void;
  onRequestQuote?: (product: Product) => void;
  onViewDetails?: (productId: string) => void;
  onQuickBulkInquiry?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onOpenDetail,
  onRequestQuote,
  onViewDetails,
  onQuickBulkInquiry,
}) => {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const { showToast } = useNotification();

  const handleOpenDetail = () => {
    if (onOpenDetail) onOpenDetail(product.id);
    else if (onViewDetails) onViewDetails(product.id);
  };

  const handleRequestQuote = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onRequestQuote) onRequestQuote(product);
    else if (onQuickBulkInquiry) onQuickBulkInquiry(product);
  };

  const isLiked = isInWishlist(product.id);
  const discountPercent = Math.round(
    ((product.b2cPrice - product.b2cDiscountPrice) / product.b2cPrice) * 100
  );

  const lowestB2BPrice =
    product.b2bPricingSlabs && product.b2bPricingSlabs.length
      ? product.b2bPricingSlabs[product.b2bPricingSlabs.length - 1].pricePerUnit
      : null;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
    showToast('success', 'Added to Cart', `${product.name} added to your cart.`);
  };

  return (
    <div
      onClick={handleOpenDetail}
      className="group bg-[#0d0d0d] border border-[#222222] hover:border-[#c5a059] transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer"
    >
      <div>
        {/* Image Container with Badges */}
        <div className="relative h-56 sm:h-64 overflow-hidden bg-[#111111]">
          <img
            src={product.images?.[0] || 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-90 group-hover:brightness-100"
          />

          {/* Badges Overlay */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
            {discountPercent > 0 && (
              <span className="bg-[#1a0505] border border-rose-600/50 text-rose-400 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 shadow-sm">
                {discountPercent}% OFF
              </span>
            )}
            {product.isBestSeller && (
              <span className="bg-[#050505]/90 border border-[#c5a059] text-[#c5a059] text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 shadow-sm">
                BESTSELLER
              </span>
            )}
            {product.isCustomizable && (
              <span className="bg-[#0b1329] border border-sky-500/50 text-sky-400 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 shadow-sm">
                CUSTOM LOGO
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product);
              showToast(
                'info',
                isLiked ? 'Removed from Wishlist' : 'Saved to Wishlist',
                product.name
              );
            }}
            className={`absolute top-2.5 right-2.5 p-2 transition-colors z-10 ${
              isLiked
                ? 'bg-rose-950/80 text-rose-400 border border-rose-700/50'
                : 'bg-[#0a0a0a]/80 text-[#888888] hover:text-[#c5a059] border border-[#222222]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
          </button>

          {/* Stock Tag */}
          <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none">
            <span className="text-[9px] font-bold bg-[#050505]/90 text-[#888888] border border-[#222222] px-2 py-0.5">
              SKU: {product.sku}
            </span>
            {product.stock <= product.lowStockThreshold && (
              <span className="text-[9px] font-bold bg-[#291500] border border-[#c5a059]/50 text-[#c5a059] px-2 py-0.5">
                Only {product.stock} Left
              </span>
            )}
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs text-[#888888]">
            <span className="font-bold text-[10px] text-[#c5a059] bg-[#141414] border border-[#c5a059]/30 px-2 py-0.5 uppercase tracking-wider">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-[#e5e5e5] font-bold text-xs">
              <Star className="w-3.5 h-3.5 fill-[#c5a059] text-[#c5a059]" />
              <span>{product.rating}</span>
              <span className="text-[#666666] font-normal">({product.reviewCount})</span>
            </div>
          </div>

          <h3 className="font-serif italic font-bold text-sm text-white line-clamp-1 group-hover:text-[#c5a059] transition-colors">
            {product.name}
          </h3>

          <p className="text-xs text-[#888888] line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Color Dots */}
          <div className="flex items-center gap-1.5 pt-1">
            <span className="text-[10px] text-[#666666] uppercase tracking-wider">Tones:</span>
            {(product.colors || []).map((c, i) => (
              <span
                key={i}
                title={c.name}
                className="w-3 h-3 border border-[#333333] shadow-xs"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>

          {/* Dual Price Display (B2C & B2B) */}
          <div className="pt-3 border-t border-[#1f1f1f] flex items-end justify-between">
            <div>
              <span className="text-[9px] text-[#666666] uppercase tracking-wider font-bold block">Retail (B2C)</span>
              <div className="flex items-baseline gap-1.5 mt-0.5">
                <span className="text-base font-bold text-white">
                  ₹{product.b2cDiscountPrice.toLocaleString()}
                </span>
                <span className="text-xs text-[#666666] line-through">
                  ₹{product.b2cPrice.toLocaleString()}
                </span>
              </div>
            </div>

            {lowestB2BPrice && (
              <div className="text-right">
                <span className="text-[9px] text-[#c5a059] uppercase tracking-widest font-bold block">
                  Wholesale
                </span>
                <span className="text-[11px] font-bold text-[#c5a059] bg-[#141414] px-2 py-0.5 border border-[#c5a059]/30">
                  from ₹{lowestB2BPrice}/u
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-4 pt-0 grid grid-cols-2 gap-2">
        <button
          onClick={handleQuickAdd}
          className="py-2.5 px-3 bg-[#141414] hover:bg-[#1c1c1c] text-white border border-[#2a2a2a] hover:border-[#c5a059] text-[10px] uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <ShoppingBag className="w-3.5 h-3.5 text-[#c5a059]" />
          <span>Add to Bag</span>
        </button>

        <button
          onClick={handleRequestQuote}
          className="py-2.5 px-3 bg-[#c5a059] hover:bg-[#dfba73] text-black text-[10px] uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
        >
          <Building2 className="w-3.5 h-3.5" />
          <span>Bulk Quote</span>
        </button>
      </div>
    </div>
  );
};
