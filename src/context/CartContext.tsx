import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '../types';
import { api } from '../services/api';

export interface CartItem {
  id: string; // unique item instance id
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
  unitPrice: number;
  isCustomized?: boolean;
  customLogoUrl?: string;
  customPrintingType?: string;
  customBrandingPosition?: string;
  customPackaging?: string;
  customNotes?: string;
  customizationFeePerUnit?: number;
}

interface CartContextType {
  items: CartItem[];
  wishlist: Product[];
  appliedCoupon: { code: string; discount: number; description: string } | null;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (
    product: Product,
    quantity?: number,
    options?: {
      color?: string;
      size?: string;
      isCustomized?: boolean;
      customLogoUrl?: string;
      customPrintingType?: string;
      customBrandingPosition?: string;
      customPackaging?: string;
      customNotes?: string;
      customPriceOverride?: number;
    }
  ) => void;
  updateQuantity: (itemId: string, newQuantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string, customerType?: 'B2C' | 'B2B') => Promise<{ success: boolean; message: string }>;
  removeCoupon: () => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  subtotal: number;
  totalCustomizationFee: number;
  couponDiscount: number;
  shippingFee: number;
  gstTax: number;
  grandTotal: number;
  totalItemsCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('gb_cart');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    const saved = localStorage.getItem('gb_wishlist');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discount: number;
    description: string;
  } | null>(null);

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('gb_cart', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem('gb_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const calculateItemUnitPrice = (product: Product, quantity: number): number => {
    if (!product.b2bPricingSlabs || product.b2bPricingSlabs.length === 0) {
      return product.b2cDiscountPrice;
    }
    for (const slab of product.b2bPricingSlabs) {
      if (quantity >= slab.minQty && (slab.maxQty === null || quantity <= slab.maxQty)) {
        return slab.pricePerUnit;
      }
    }
    return product.b2cDiscountPrice;
  };

  const addToCart = (
    product: Product,
    quantity: number = 1,
    options?: {
      color?: string;
      size?: string;
      isCustomized?: boolean;
      customLogoUrl?: string;
      customPrintingType?: string;
      customBrandingPosition?: string;
      customPackaging?: string;
      customNotes?: string;
      customPriceOverride?: number;
    }
  ) => {
    const color = options?.color || product.colors[0]?.name || 'Standard';
    const size = options?.size || product.sizes[0] || 'Standard';
    const isCustomized = Boolean(options?.isCustomized);
    const customFee = isCustomized ? product.approxCustomizationCostPerUnit || 35 : 0;

    const unitPrice = options?.customPriceOverride || calculateItemUnitPrice(product, quantity);

    // Look for existing item with exact same configurations
    const existingIndex = items.findIndex(
      (item) =>
        item.product.id === product.id &&
        item.selectedColor === color &&
        item.selectedSize === size &&
        item.isCustomized === isCustomized &&
        item.customPrintingType === options?.customPrintingType
    );

    if (existingIndex > -1) {
      const updated = [...items];
      const newQty = updated[existingIndex].quantity + quantity;
      const recomputedUnitPrice = calculateItemUnitPrice(product, newQty);
      updated[existingIndex].quantity = newQty;
      updated[existingIndex].unitPrice = recomputedUnitPrice;
      setItems(updated);
    } else {
      const newItem: CartItem = {
        id: `ci-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        product,
        quantity,
        selectedColor: color,
        selectedSize: size,
        unitPrice,
        isCustomized,
        customLogoUrl: options?.customLogoUrl,
        customPrintingType: options?.customPrintingType,
        customBrandingPosition: options?.customBrandingPosition,
        customPackaging: options?.customPackaging,
        customNotes: options?.customNotes,
        customizationFeePerUnit: customFee,
      };
      setItems((prev) => [...prev, newItem]);
    }

    setIsCartOpen(true);
  };

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          const newUnitPrice = calculateItemUnitPrice(item.product, newQuantity);
          return {
            ...item,
            quantity: newQuantity,
            unitPrice: newUnitPrice,
          };
        }
        return item;
      })
    );
  };

  const removeFromCart = (itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const clearCart = () => {
    setItems([]);
    setAppliedCoupon(null);
  };

  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((p) => p.id === productId);
  };

  // Subtotal calculations
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalCustomizationFee = items.reduce(
    (sum, item) => sum + (item.customizationFeePerUnit || 0) * item.quantity,
    0
  );

  const couponDiscount = appliedCoupon ? appliedCoupon.discount : 0;

  // Free shipping threshold for B2C above ₹1499
  const shippingFee = subtotal > 0 && subtotal < 1499 ? 99 : 0;

  const taxableAmount = Math.max(0, subtotal + totalCustomizationFee - couponDiscount);
  // GST 18%
  const gstTax = Math.round(taxableAmount * 0.18);
  const grandTotal = taxableAmount + shippingFee + gstTax;
  const totalItemsCount = items.reduce((count, item) => count + item.quantity, 0);

  const applyCoupon = async (code: string, customerType: 'B2C' | 'B2B' = 'B2C') => {
    try {
      const res = await api.validateCoupon(code, subtotal, customerType);
      setAppliedCoupon({
        code: res.code,
        discount: res.discount,
        description: res.description,
      });
      return { success: true, message: `Coupon applied: Saved ₹${res.discount.toLocaleString()}` };
    } catch (err: any) {
      return { success: false, message: err.message || 'Invalid coupon code' };
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        wishlist,
        appliedCoupon,
        isCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        applyCoupon,
        removeCoupon,
        toggleWishlist,
        isInWishlist,
        subtotal,
        totalCustomizationFee,
        couponDiscount,
        shippingFee,
        gstTax,
        grandTotal,
        totalItemsCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
