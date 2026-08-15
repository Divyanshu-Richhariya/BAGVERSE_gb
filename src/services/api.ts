import {
  Product,
  Category,
  User,
  Organization,
  Order,
  Quotation,
  SupportTicket,
  Review,
  Coupon,
  WebsiteSettings,
  AdminNotification,
  EmailLog,
} from '../types';

const API_BASE = '/api';

export const api = {
  // Products
  async getProducts(params?: {
    category?: string;
    search?: string;
    sort?: string;
    minPrice?: number;
    maxPrice?: number;
    customizable?: boolean;
    featured?: boolean;
    bestseller?: boolean;
    inStockOnly?: boolean;
    limit?: number;
  }): Promise<Product[] & { products: Product[] }> {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, val]) => {
        if (val !== undefined && val !== null && val !== '') {
          query.append(key, String(val));
        }
      });
    }
    const res = await fetch(`${API_BASE}/products?${query.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch products');
    const data = await res.json();
    const arr = Array.isArray(data) ? data : data.products || [];
    (arr as any).products = arr;
    return arr as Product[] & { products: Product[] };
  },

  async getProduct(idOrSlug: string): Promise<Product> {
    const res = await fetch(`${API_BASE}/products/${idOrSlug}`);
    if (!res.ok) throw new Error('Product not found');
    return res.json();
  },

  async createProduct(product: Partial<Product>): Promise<Product & { product: Product }> {
    const res = await fetch(`${API_BASE}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    });
    if (!res.ok) throw new Error('Failed to create product');
    const data = await res.json();
    (data as any).product = data;
    return data as Product & { product: Product };
  },

  async updateProduct(id: string, product: Partial<Product>): Promise<Product & { product: Product }> {
    const res = await fetch(`${API_BASE}/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    });
    if (!res.ok) throw new Error('Failed to update product');
    const data = await res.json();
    (data as any).product = data;
    return data as Product & { product: Product };
  },

  async deleteProduct(id: string): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/products/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete product');
    return res.json();
  },

  // Categories
  async getCategories(): Promise<Category[]> {
    const res = await fetch(`${API_BASE}/categories`);
    if (!res.ok) throw new Error('Failed to fetch categories');
    return res.json();
  },

  async createCategory(cat: { name: string; description: string; image?: string }): Promise<Category> {
    const res = await fetch(`${API_BASE}/categories`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cat),
    });
    if (!res.ok) throw new Error('Failed to create category');
    return res.json();
  },

  // Pricing calculation
  async calculateTierPricing(params: {
    productId: string;
    quantity: number;
    customizationRequired?: boolean;
    printingType?: string;
  }) {
    const res = await fetch(`${API_BASE}/pricing/calculate-tier`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    if (!res.ok) throw new Error('Failed to calculate tier pricing');
    return res.json();
  },

  // Coupons
  async validateCoupon(code: string, subtotal: number, customerType: 'B2C' | 'B2B') {
    const res = await fetch(`${API_BASE}/coupons/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, subtotal, customerType }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Invalid coupon');
    return data;
  },

  // Orders
  async getOrders(userId?: string, role?: string): Promise<Order[]> {
    const headers: Record<string, string> = {};
    if (userId) headers['x-user-id'] = userId;
    if (role) headers['x-user-role'] = role;

    const res = await fetch(`${API_BASE}/orders`, { headers });
    if (!res.ok) throw new Error('Failed to fetch orders');
    return res.json();
  },

  async getOrder(id: string): Promise<Order> {
    const res = await fetch(`${API_BASE}/orders/${id}`);
    if (!res.ok) throw new Error('Order not found');
    return res.json();
  },

  async createOrder(orderData: any): Promise<Order & { order: Order }> {
    const res = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to create order');
    (data as any).order = data;
    return data as Order & { order: Order };
  },

  async updateOrderStatus(id: string, payloadOrStatus: string | {
    orderStatus?: string;
    note?: string;
    courierPartner?: string;
    trackingNumber?: string;
    estimatedDelivery?: string;
  }): Promise<Order & { order: Order }> {
    const payload = typeof payloadOrStatus === 'string' ? { orderStatus: payloadOrStatus } : payloadOrStatus;
    const res = await fetch(`${API_BASE}/orders/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Failed to update order status');
    const data = await res.json();
    (data as any).order = data;
    return data as Order & { order: Order };
  },

  async updateProductionStatus(id: string, payload: { productionStatus: string; note?: string }): Promise<Order & { order: Order }> {
    const res = await fetch(`${API_BASE}/orders/${id}/production-status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Failed to update production status');
    const data = await res.json();
    (data as any).order = data;
    return data as Order & { order: Order };
  },

  // Quotations
  async getQuotations(userId?: string, role?: string): Promise<Quotation[]> {
    const headers: Record<string, string> = {};
    if (userId) headers['x-user-id'] = userId;
    if (role) headers['x-user-role'] = role;

    const res = await fetch(`${API_BASE}/quotes`, { headers });
    if (!res.ok) throw new Error('Failed to fetch quotations');
    return res.json();
  },

  async getQuotation(id: string): Promise<Quotation> {
    const res = await fetch(`${API_BASE}/quotes/${id}`);
    if (!res.ok) throw new Error('Quotation not found');
    return res.json();
  },

  async createQuotation(quoteData: any): Promise<Quotation & { quotation: Quotation }> {
    const res = await fetch(`${API_BASE}/quotes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(quoteData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to submit quotation');
    (data as any).quotation = data;
    return data as Quotation & { quotation: Quotation };
  },

  async updateAdminQuotePricing(id: string, payload: any): Promise<Quotation> {
    const res = await fetch(`${API_BASE}/quotes/${id}/admin-pricing`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Failed to update quote pricing');
    return res.json();
  },

  async customerQuoteAction(id: string, action: 'accept' | 'reject' | 'negotiate', notes?: string): Promise<Quotation> {
    const res = await fetch(`${API_BASE}/quotes/${id}/customer-action`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, notes }),
    });
    if (!res.ok) throw new Error('Failed to update quote action');
    return res.json();
  },

  async convertQuoteToOrder(id: string, payload: { advanceAmount?: number; paymentMethod?: string; transactionId?: string }) {
    const res = await fetch(`${API_BASE}/quotes/${id}/convert-to-order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Failed to convert quote to order');
    return res.json();
  },

  // Auth
  async login(email: string, role?: string) {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, role }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Login failed');
    return data;
  },

  async register(formData: any) {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Registration failed');
    return data;
  },

  async updateProfile(userId: string, profileData: any) {
    const res = await fetch(`${API_BASE}/auth/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': userId,
      },
      body: JSON.stringify(profileData),
    });
    return res.json();
  },

  // Reviews
  async getReviews(productId?: string): Promise<Review[]> {
    const url = productId ? `${API_BASE}/reviews?productId=${productId}` : `${API_BASE}/reviews`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch reviews');
    return res.json();
  },

  async createReview(review: Partial<Review>): Promise<Review> {
    const res = await fetch(`${API_BASE}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(review),
    });
    if (!res.ok) throw new Error('Failed to post review');
    return res.json();
  },

  // Support Tickets
  async getSupportTickets(userId?: string, role?: string): Promise<SupportTicket[]> {
    return this.getTickets(userId, role);
  },

  async createSupportTicket(ticketData: any): Promise<SupportTicket> {
    return this.createTicket(ticketData);
  },

  async updateQuotationStatus(id: string, status: string): Promise<{ quotation: Quotation }> {
    const res = await fetch(`${API_BASE}/quotes/${id}/admin-pricing`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    const updated = await res.json();
    return { quotation: updated };
  },

  // Tickets
  async getTickets(userId?: string, role?: string): Promise<SupportTicket[]> {
    const headers: Record<string, string> = {};
    if (userId) headers['x-user-id'] = userId;
    if (role) headers['x-user-role'] = role;

    const res = await fetch(`${API_BASE}/tickets`, { headers });
    return res.json();
  },

  async createTicket(ticketData: any): Promise<SupportTicket> {
    const res = await fetch(`${API_BASE}/tickets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(ticketData),
    });
    return res.json();
  },

  async replyTicket(id: string, payload: { sender: string; senderRole: 'CUSTOMER' | 'ADMIN'; message: string }) {
    const res = await fetch(`${API_BASE}/tickets/${id}/reply`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  // Admin Analytics & CRM
  async getAdminDashboard(): Promise<any> {
    const res = await fetch(`${API_BASE}/admin/dashboard`);
    if (!res.ok) throw new Error('Failed to fetch dashboard data');
    return res.json();
  },

  async getAdminCustomers(): Promise<{ b2c: any[]; b2b: any[] }> {
    const res = await fetch(`${API_BASE}/admin/customers`);
    return res.json();
  },

  async getAdminNotifications(): Promise<AdminNotification[]> {
    const res = await fetch(`${API_BASE}/admin/notifications`);
    return res.json();
  },

  async markNotificationRead(id: string) {
    const res = await fetch(`${API_BASE}/admin/notifications/${id}/read`, {
      method: 'PATCH',
    });
    return res.json();
  },

  async markAllNotificationsRead() {
    const res = await fetch(`${API_BASE}/admin/notifications/mark-all-read`, {
      method: 'POST',
    });
    return res.json();
  },

  async getEmailLogs(): Promise<EmailLog[]> {
    const res = await fetch(`${API_BASE}/admin/email-logs`);
    return res.json();
  },

  // Settings
  async getSettings(): Promise<WebsiteSettings> {
    const res = await fetch(`${API_BASE}/settings`);
    if (!res.ok) throw new Error('Failed to fetch settings');
    return res.json();
  },

  async updateSettings(settings: Partial<WebsiteSettings>) {
    const res = await fetch(`${API_BASE}/settings`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings),
    });
    return res.json();
  },

  // Payment simulation
  async simulatePayment(amount: number, currency: string = 'INR') {
    const res = await fetch(`${API_BASE}/payments/create-order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount, currency }),
    });
    return res.json();
  },

  async verifyPayment(orderId: string, paymentId: string) {
    const res = await fetch(`${API_BASE}/payments/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ razorpay_order_id: orderId, razorpay_payment_id: paymentId }),
    });
    return res.json();
  },
};
