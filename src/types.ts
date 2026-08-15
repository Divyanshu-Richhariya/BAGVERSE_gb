export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'SUPER_ADMIN' | 'ADMIN' | 'B2C_CUSTOMER' | 'B2B_CUSTOMER';
  passwordHash?: string;
  organizationId?: string;
  organizationName?: string;
  gstNumber?: string;
  addresses: Address[];
  createdAt: string;
  lastLogin?: string;
}

export interface Organization {
  id: string;
  name: string;
  type: 'Coaching Institute' | 'School' | 'College/University' | 'Corporate' | 'NGO' | 'Retailer/Distributor' | 'Event/Other';
  contactPerson: string;
  email: string;
  phone: string;
  gstNumber?: string;
  billingAddress: Address;
  shippingAddress: Address;
  website?: string;
  logoUrl?: string;
  verified: boolean;
  totalOrdersCount: number;
  totalBusinessValue: number;
  createdAt: string;
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  isDefault?: boolean;
  type?: 'Home' | 'Office' | 'School/Institute' | 'Warehouse';
}

export interface PriceSlab {
  minQty: number;
  maxQty: number | null; // null means and above
  pricePerUnit: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  category: string;
  categoryId: string;
  shortDescription: string;
  description: string;
  features: string[];
  specifications: {
    material: string;
    dimensions: string;
    weight: string;
    capacity: string;
    waterResistant: boolean;
    compartments: number;
    laptopSize?: string;
    warranty: string;
    origin: string;
  };
  images: string[];
  colors: { name: string; hex: string; inStock: boolean }[];
  sizes: string[];
  b2cPrice: number;
  b2cDiscountPrice: number;
  b2bPricingSlabs: PriceSlab[];
  moqB2C: number;
  moqB2B: number;
  stock: number;
  lowStockThreshold: number;
  isCustomizable: boolean;
  customPrintingOptions: string[];
  approxCustomizationCostPerUnit: number;
  isFeatured: boolean;
  isBestSeller: boolean;
  isActive: boolean;
  rating: number;
  reviewCount: number;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  itemCount: number;
  isActive: boolean;
}

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  sku: string;
  unitPrice: number;
  quantity: number;
  total: number;
  color?: string;
  size?: string;
  isCustomized?: boolean;
  customizationDetails?: {
    logoUrl?: string;
    printingType?: string;
    position?: string;
    notes?: string;
  };
}

export type OrderStatus =
  | 'Order Placed'
  | 'Payment Confirmed'
  | 'Processing'
  | 'Packed'
  | 'Dispatched'
  | 'In Transit'
  | 'Delivered'
  | 'Cancelled'
  | 'Returned';

export type B2BProductionStatus =
  | 'Quotation'
  | 'Approved'
  | 'Advance Received'
  | 'Production'
  | 'Quality Check'
  | 'Packed'
  | 'Dispatched'
  | 'Delivered';

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerType: 'B2C' | 'B2B';
  organizationName?: string;
  organizationType?: string;
  gstNumber?: string;
  items: OrderItem[];
  pricing: {
    subtotal: number;
    discount: number;
    customizationCharge: number;
    shipping: number;
    gstTax: number;
    grandTotal: number;
    advancePaid?: number;
    balanceDue?: number;
  };
  payment: {
    method: 'Razorpay' | 'UPI' | 'CreditCard' | 'DebitCard' | 'NetBanking' | 'CorporatePO' | 'BankTransfer' | 'COD';
    status: 'PAID' | 'ADVANCE_PAID' | 'PENDING' | 'FAILED' | 'REFUNDED';
    transactionId?: string;
    paidAt?: string;
  };
  shippingAddress: Address;
  billingAddress: Address;
  orderStatus: OrderStatus;
  productionStatus?: B2BProductionStatus;
  tracking: {
    courierPartner: string;
    trackingNumber: string;
    trackingUrl?: string;
    dispatchedAt?: string;
    estimatedDelivery?: string;
  };
  timeline: {
    status: string;
    timestamp: string;
    note: string;
    updatedBy?: string;
  }[];
  quotationId?: string;
  customerNotes?: string;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export type QuoteStatus =
  | 'New'
  | 'Under Review'
  | 'Quotation Sent'
  | 'Negotiation'
  | 'Accepted'
  | 'Rejected'
  | 'Converted to Order';

export interface Quotation {
  id: string;
  quoteNumber: string;
  userId?: string;
  organizationName: string;
  organizationType: string;
  contactPerson: string;
  email: string;
  phone: string;
  gstNumber?: string;
  productId: string;
  productName: string;
  productImage: string;
  productSku: string;
  requestedQuantity: number;
  selectedColor?: string;
  selectedSize?: string;
  requiredDeliveryDate: string;
  deliveryLocation: {
    city: string;
    state: string;
    pincode: string;
    fullAddress?: string;
  };
  customization: {
    required: boolean;
    logoUrl?: string;
    logoFileName?: string;
    printingType: string; // 'Screen Printing' | 'Embroidery' | 'Digital Printing' | 'Heat Transfer' | 'Custom Label'
    brandingPosition: string; // 'Front Center' | 'Top Flap' | 'Side Pocket' | 'Shoulder Strap'
    packagingType: string; // 'Individual Polybag' | 'Eco Kraft Box' | 'Bulk Master Carton'
    specialInstructions?: string;
  };
  quoteStatus: QuoteStatus;
  pricingBreakdown?: {
    basePricePerUnit: number;
    bulkDiscountPercent: number;
    discountedUnitPrice: number;
    subtotal: number;
    customizationChargePerUnit: number;
    totalCustomizationCharge: number;
    packagingCharge: number;
    shippingEstimate: number;
    gstRatePercent: number;
    gstAmount: number;
    grandTotal: number;
    advanceRequirementPercent: number;
    advancePayable: number;
    balancePayable: number;
  };
  validityDate?: string;
  paymentTerms?: string;
  estimatedProductionDays?: number;
  estimatedDeliveryDate?: string;
  adminRemarks?: string;
  customerNegotiationNotes?: string;
  orderId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SupportTicket {
  id: string;
  ticketNumber: string;
  userId: string;
  userName: string;
  userEmail: string;
  userType: 'B2C' | 'B2B';
  category: 'General Enquiry' | 'Order Issue' | 'Payment Issue' | 'Product Enquiry' | 'Bulk Order Enquiry' | 'Customization Enquiry';
  subject: string;
  message: string;
  relatedOrderId?: string;
  status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
  priority: 'Low' | 'Medium' | 'High';
  replies: {
    id: string;
    sender: string;
    senderRole: 'CUSTOMER' | 'ADMIN';
    message: string;
    timestamp: string;
  }[];
  createdAt: string;
  updatedAt: string;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  createdAt: string;
}

export interface Coupon {
  id: string;
  code: string;
  description: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderValue: number;
  maxDiscount?: number;
  validUntil: string;
  applicableFor: 'ALL' | 'B2C' | 'B2B';
  usageCount: number;
  isActive: boolean;
}

export interface WebsiteSettings {
  companyName: string;
  tagline: string;
  logo: string;
  email: string;
  supportEmail: string;
  salesEmail: string;
  phone: string;
  whatsapp: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  gstNumber: string;
  panNumber: string;
  cinNumber: string;
  bankDetails: {
    accountName: string;
    bankName: string;
    accountNumber: string;
    ifscCode: string;
    branch: string;
  };
  businessHours: string;
  freeShippingThresholdB2C: number;
  standardShippingFeeB2C: number;
  defaultGstPercent: number;
  socialLinks: {
    instagram: string;
    facebook: string;
    linkedin: string;
    twitter: string;
    youtube: string;
  };
  bannerAlert: {
    enabled: boolean;
    text: string;
    linkUrl?: string;
  };
}

export interface AdminNotification {
  id: string;
  type: 'NEW_ORDER' | 'NEW_QUOTE' | 'QUOTE_ACCEPTED' | 'PAYMENT_RECEIVED' | 'LOW_STOCK' | 'NEW_USER' | 'NEW_TICKET';
  title: string;
  message: string;
  linkUrl: string;
  read: boolean;
  timestamp: string;
}

export interface EmailLog {
  id: string;
  to: string;
  subject: string;
  templateType: string;
  contentSummary: string;
  sentAt: string;
}
