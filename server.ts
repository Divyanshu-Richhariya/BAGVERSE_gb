import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { db } from './server/dataStore';
import {
  Order,
  Quotation,
  Product,
  Category,
  User,
  Organization,
  SupportTicket,
  Review,
} from './src/types';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '20mb' }));
  app.use(express.urlencoded({ extended: true, limit: '20mb' }));

  // Request logger for API calls
  app.use((req, res, next) => {
    if (req.url.startsWith('/api')) {
      console.log(`[API] ${req.method} ${req.url}`);
    }
    next();
  });

  // ==========================================
  // AUTH & USERS ENDPOINTS
  // ==========================================
  app.post('/api/auth/login', (req: Request, res: Response) => {
    const { email, password, role } = req.body;
    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    const user = db.users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase().trim()
    );

    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Update last login
    user.lastLogin = new Date().toISOString();

    let org = null;
    if (user.organizationId) {
      org = db.organizations.find((o) => o.id === user.organizationId);
    }

    res.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        organizationId: user.organizationId,
        organizationName: user.organizationName,
        gstNumber: user.gstNumber,
        addresses: user.addresses,
      },
      organization: org,
      token: `token_${user.id}_${Date.now()}`,
    });
  });

  app.post('/api/auth/register', (req: Request, res: Response) => {
    const {
      name,
      email,
      phone,
      password,
      customerType, // 'B2C' | 'B2B'
      // B2B specific fields:
      organizationName,
      organizationType,
      contactPerson,
      gstNumber,
      website,
      address,
    } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({ error: 'Name, email, and phone are required' });
    }

    const existing = db.users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase().trim()
    );
    if (existing) {
      return res.status(400).json({ error: 'An account with this email already exists' });
    }

    const userId = `usr-${Date.now()}`;
    const userAddresses = [];

    if (address) {
      userAddresses.push({
        id: `addr-${Date.now()}`,
        fullName: name,
        phone: phone,
        addressLine1: address.addressLine1 || address.street || 'Address Line 1',
        addressLine2: address.addressLine2 || '',
        city: address.city || 'City',
        state: address.state || 'State',
        pincode: address.pincode || '000000',
        country: 'India',
        isDefault: true,
        type: customerType === 'B2B' ? ('School/Institute' as const) : ('Home' as const),
      });
    }

    let createdOrgId: string | undefined;

    if (customerType === 'B2B') {
      createdOrgId = `org-${Date.now()}`;
      const defaultAddr = userAddresses[0] || {
        id: `addr-org-${Date.now()}`,
        fullName: contactPerson || name,
        phone: phone,
        addressLine1: 'Institutional Campus',
        city: 'City',
        state: 'State',
        pincode: '110001',
        country: 'India',
        type: 'School/Institute' as const,
      };

      const newOrg: Organization = {
        id: createdOrgId,
        name: organizationName || `${name}'s Organization`,
        type: organizationType || 'Coaching Institute',
        contactPerson: contactPerson || name,
        email: email,
        phone: phone,
        gstNumber: gstNumber || '',
        billingAddress: defaultAddr,
        shippingAddress: defaultAddr,
        website: website || '',
        verified: false,
        totalOrdersCount: 0,
        totalBusinessValue: 0,
        createdAt: new Date().toISOString(),
      };
      db.organizations.push(newOrg);
    }

    const newUser: User = {
      id: userId,
      name,
      email: email.toLowerCase().trim(),
      phone,
      role: customerType === 'B2B' ? 'B2B_CUSTOMER' : 'B2C_CUSTOMER',
      organizationId: createdOrgId,
      organizationName: organizationName,
      gstNumber: gstNumber,
      addresses: userAddresses,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
    };

    db.users.push(newUser);

    // Notify admin
    db.addNotification(
      'NEW_USER',
      `New ${customerType} Account: ${name}`,
      `${name} (${email}) created a new account${organizationName ? ` for ${organizationName}` : ''}.`,
      customerType === 'B2B' ? '/admin/customers' : '/admin/customers'
    );

    // Welcome email simulation
    db.logEmail(
      email,
      `Welcome to GB Pvt. Limited - Bag Solutions`,
      'WELCOME_EMAIL',
      `Hello ${name}, welcome to GB Pvt. Limited. Your ${customerType} account is active.`
    );

    res.status(201).json({
      success: true,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        role: newUser.role,
        organizationId: newUser.organizationId,
        organizationName: newUser.organizationName,
        gstNumber: newUser.gstNumber,
        addresses: newUser.addresses,
      },
      token: `token_${newUser.id}_${Date.now()}`,
    });
  });

  // Get Current User Profile
  app.get('/api/auth/me', (req: Request, res: Response) => {
    const userId = req.headers['x-user-id'] as string;
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    const user = db.users.find((u) => u.id === userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    let org = null;
    if (user.organizationId) {
      org = db.organizations.find((o) => o.id === user.organizationId);
    }
    res.json({ user, organization: org });
  });

  // Update profile / address
  app.put('/api/auth/profile', (req: Request, res: Response) => {
    const userId = req.headers['x-user-id'] as string;
    const user = db.users.find((u) => u.id === userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    const { name, phone, addresses, organizationName, gstNumber } = req.body;
    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (addresses) user.addresses = addresses;
    if (organizationName) user.organizationName = organizationName;
    if (gstNumber) user.gstNumber = gstNumber;

    if (user.organizationId) {
      const org = db.organizations.find((o) => o.id === user.organizationId);
      if (org) {
        if (organizationName) org.name = organizationName;
        if (gstNumber) org.gstNumber = gstNumber;
        if (addresses && addresses[0]) {
          org.billingAddress = addresses[0];
          org.shippingAddress = addresses[0];
        }
      }
    }

    res.json({ success: true, user });
  });

  // ==========================================
  // PRODUCTS & CATEGORIES ENDPOINTS
  // ==========================================
  app.get('/api/products', (req: Request, res: Response) => {
    let result = [...db.products];
    const {
      category,
      search,
      sort,
      minPrice,
      maxPrice,
      customizable,
      featured,
      bestseller,
      inStockOnly,
    } = req.query;

    if (category && category !== 'all') {
      result = result.filter(
        (p) =>
          p.categoryId === category ||
          p.category.toLowerCase().includes(String(category).toLowerCase())
      );
    }

    if (search) {
      const q = String(search).toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.features.some((f) => f.toLowerCase().includes(q))
      );
    }

    if (minPrice) {
      result = result.filter((p) => p.b2cDiscountPrice >= Number(minPrice));
    }
    if (maxPrice) {
      result = result.filter((p) => p.b2cDiscountPrice <= Number(maxPrice));
    }

    if (customizable === 'true') {
      result = result.filter((p) => p.isCustomizable);
    }
    if (featured === 'true') {
      result = result.filter((p) => p.isFeatured);
    }
    if (bestseller === 'true') {
      result = result.filter((p) => p.isBestSeller);
    }
    if (inStockOnly === 'true') {
      result = result.filter((p) => p.stock > 0);
    }

    // Sorting
    if (sort === 'price-asc') {
      result.sort((a, b) => a.b2cDiscountPrice - b.b2cDiscountPrice);
    } else if (sort === 'price-desc') {
      result.sort((a, b) => b.b2cDiscountPrice - a.b2cDiscountPrice);
    } else if (sort === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sort === 'newest') {
      result.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    } else {
      // Default: featured first, then bestsellers
      result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }

    res.json(result);
  });

  app.get('/api/products/:idOrSlug', (req: Request, res: Response) => {
    const { idOrSlug } = req.params;
    const product = db.products.find(
      (p) => p.id === idOrSlug || p.slug === idOrSlug
    );
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  });

  // Admin Create Product
  app.post('/api/products', (req: Request, res: Response) => {
    const data = req.body;
    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      sku: data.sku || `GB-SKU-${Math.floor(1000 + Math.random() * 9000)}`,
      name: data.name,
      slug:
        data.slug ||
        data.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, ''),
      category: data.category || 'Backpacks',
      categoryId: data.categoryId || 'cat-backpacks',
      shortDescription: data.shortDescription || '',
      description: data.description || '',
      features: data.features || [],
      specifications: data.specifications || {
        material: 'Premium Polyester',
        dimensions: '45 x 30 x 15 cm',
        weight: '600g',
        capacity: '25L',
        waterResistant: true,
        compartments: 3,
        warranty: '1 Year',
        origin: 'Made in India',
      },
      images:
        data.images && data.images.length
          ? data.images
          : [
              'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80',
            ],
      colors: data.colors || [{ name: 'Black', hex: '#000000', inStock: true }],
      sizes: data.sizes || ['Standard'],
      b2cPrice: Number(data.b2cPrice) || 1999,
      b2cDiscountPrice: Number(data.b2cDiscountPrice) || 1499,
      b2bPricingSlabs: data.b2bPricingSlabs || [
        { minQty: 1, maxQty: 9, pricePerUnit: 1499 },
        { minQty: 10, maxQty: 49, pricePerUnit: 1199 },
        { minQty: 50, maxQty: 99, pricePerUnit: 999 },
        { minQty: 100, maxQty: 499, pricePerUnit: 849 },
        { minQty: 500, maxQty: null, pricePerUnit: 699 },
      ],
      moqB2C: 1,
      moqB2B: Number(data.moqB2B) || 10,
      stock: Number(data.stock) || 100,
      lowStockThreshold: Number(data.lowStockThreshold) || 20,
      isCustomizable: Boolean(data.isCustomizable),
      customPrintingOptions: data.customPrintingOptions || [
        'Screen Printing',
        'Embroidery',
        'Heat Transfer',
      ],
      approxCustomizationCostPerUnit: Number(data.approxCustomizationCostPerUnit) || 35,
      isFeatured: Boolean(data.isFeatured),
      isBestSeller: Boolean(data.isBestSeller),
      isActive: data.isActive !== undefined ? Boolean(data.isActive) : true,
      rating: 5.0,
      reviewCount: 0,
      createdAt: new Date().toISOString(),
    };

    db.products.unshift(newProduct);
    res.status(201).json(newProduct);
  });

  // Admin Update Product
  app.put('/api/products/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    const index = db.products.findIndex((p) => p.id === id);
    if (index === -1) {
      return res.status(404).json({ error: 'Product not found' });
    }
    db.products[index] = { ...db.products[index], ...req.body };
    res.json(db.products[index]);
  });

  // Admin Delete Product
  app.delete('/api/products/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    db.products = db.products.filter((p) => p.id !== id);
    res.json({ success: true, message: 'Product deleted successfully' });
  });

  // Categories
  app.get('/api/categories', (req: Request, res: Response) => {
    res.json(db.categories);
  });

  app.post('/api/categories', (req: Request, res: Response) => {
    const { name, description, image } = req.body;
    const newCat: Category = {
      id: `cat-${Date.now()}`,
      name,
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description: description || '',
      image:
        image ||
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80',
      itemCount: 0,
      isActive: true,
    };
    db.categories.push(newCat);
    res.status(201).json(newCat);
  });

  // ==========================================
  // COUPONS & PRICING ESTIMATION
  // ==========================================
  app.get('/api/coupons', (req: Request, res: Response) => {
    res.json(db.coupons.filter((c) => c.isActive));
  });

  app.post('/api/coupons/validate', (req: Request, res: Response) => {
    const { code, subtotal, customerType } = req.body;
    if (!code) {
      return res.status(400).json({ error: 'Coupon code is required' });
    }
    const coupon = db.coupons.find(
      (c) => c.code.toUpperCase() === String(code).toUpperCase().trim() && c.isActive
    );

    if (!coupon) {
      return res.status(404).json({ error: 'Invalid or expired coupon code' });
    }

    if (
      coupon.applicableFor !== 'ALL' &&
      coupon.applicableFor !== (customerType || 'B2C')
    ) {
      return res.status(400).json({
        error: `Coupon is valid only for ${coupon.applicableFor} customers`,
      });
    }

    if (subtotal < coupon.minOrderValue) {
      return res.status(400).json({
        error: `Minimum order value of ₹${coupon.minOrderValue.toLocaleString()} required for this coupon`,
      });
    }

    let discount = 0;
    if (coupon.discountType === 'percentage') {
      discount = (subtotal * coupon.discountValue) / 100;
      if (coupon.maxDiscount && discount > coupon.maxDiscount) {
        discount = coupon.maxDiscount;
      }
    } else {
      discount = coupon.discountValue;
    }

    res.json({
      success: true,
      code: coupon.code,
      discount: Math.round(discount),
      description: coupon.description,
    });
  });

  // Calculate Smart Bulk Tier Pricing
  app.post('/api/pricing/calculate-tier', (req: Request, res: Response) => {
    const { productId, quantity, customizationRequired, printingType } = req.body;
    const product = db.products.find((p) => p.id === productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const qty = Number(quantity) || 1;
    let unitPrice = product.b2cDiscountPrice;

    // Match B2B slab
    if (product.b2bPricingSlabs && product.b2bPricingSlabs.length) {
      for (const slab of product.b2bPricingSlabs) {
        if (qty >= slab.minQty && (slab.maxQty === null || qty <= slab.maxQty)) {
          unitPrice = slab.pricePerUnit;
          break;
        }
      }
    }

    const subtotal = unitPrice * qty;
    let customizationPerUnit = 0;
    if (customizationRequired) {
      customizationPerUnit = product.approxCustomizationCostPerUnit || 35;
      if (printingType === 'Embroidery') customizationPerUnit += 15;
      if (printingType === 'Laser Engraved Metal Plate') customizationPerUnit += 30;
    }

    const totalCustomization = customizationPerUnit * qty;
    const gstRate = db.settings.defaultGstPercent || 18;
    const taxableTotal = subtotal + totalCustomization;
    const gstAmount = Math.round((taxableTotal * gstRate) / 100);
    const grandTotal = taxableTotal + gstAmount;

    res.json({
      unitPrice,
      quantity: qty,
      subtotal,
      customizationPerUnit,
      totalCustomization,
      gstRate,
      gstAmount,
      grandTotal,
      isBulkQuoteRecommended: qty >= 500,
    });
  });

  // ==========================================
  // ORDERS (B2C & B2B)
  // ==========================================
  app.get('/api/orders', (req: Request, res: Response) => {
    const userId = req.headers['x-user-id'] as string;
    const userRole = req.headers['x-user-role'] as string;

    if (userRole === 'SUPER_ADMIN' || userRole === 'ADMIN') {
      return res.json(db.orders);
    }

    if (userId) {
      const userOrders = db.orders.filter((o) => o.userId === userId);
      return res.json(userOrders);
    }

    // Default return all for preview/demo
    res.json(db.orders);
  });

  app.get('/api/orders/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    const order = db.orders.find((o) => o.id === id || o.orderNumber === id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  });

  // Create Order (B2C direct or B2B confirmed)
  app.post('/api/orders', (req: Request, res: Response) => {
    const {
      userId,
      customerName,
      customerEmail,
      customerPhone,
      customerType,
      organizationName,
      organizationType,
      gstNumber,
      items,
      pricing,
      payment,
      shippingAddress,
      billingAddress,
      customerNotes,
      quotationId,
    } = req.body;

    if (!items || !items.length || !customerName || !customerEmail) {
      return res.status(400).json({ error: 'Missing required order fields' });
    }

    const isB2B = customerType === 'B2B' || Boolean(organizationName);
    const orderNum = isB2B
      ? `GB-B2B-${Math.floor(10000 + Math.random() * 90000)}`
      : `GB${Math.floor(10000 + Math.random() * 90000)}`;

    const orderId = `ord-${isB2B ? 'b2b' : 'b2c'}-${Date.now()}`;

    // Reduce stock for products
    for (const item of items) {
      const prod = db.products.find((p) => p.id === item.productId);
      if (prod) {
        prod.stock = Math.max(0, prod.stock - item.quantity);
        if (prod.stock <= prod.lowStockThreshold) {
          db.addNotification(
            'LOW_STOCK',
            `Low Stock Alert: ${prod.name}`,
            `Current stock: ${prod.stock} units. Minimum threshold: ${prod.lowStockThreshold}.`,
            '/admin/inventory'
          );
        }
      }
    }

    const newOrder: Order = {
      id: orderId,
      orderNumber: orderNum,
      userId: userId || `guest-${Date.now()}`,
      customerName,
      customerEmail,
      customerPhone: customerPhone || '+91 99999 99999',
      customerType: isB2B ? 'B2B' : 'B2C',
      organizationName,
      organizationType,
      gstNumber,
      items,
      pricing: {
        subtotal: pricing.subtotal || 0,
        discount: pricing.discount || 0,
        customizationCharge: pricing.customizationCharge || 0,
        shipping: pricing.shipping || 0,
        gstTax: pricing.gstTax || 0,
        grandTotal: pricing.grandTotal || 0,
        advancePaid: pricing.advancePaid,
        balanceDue: pricing.balanceDue,
      },
      payment: {
        method: payment?.method || 'Razorpay',
        status: payment?.status || 'PAID',
        transactionId:
          payment?.transactionId || `pay_RZP_${Math.random().toString(36).substring(2, 10)}`,
        paidAt: new Date().toISOString(),
      },
      shippingAddress: shippingAddress || {
        id: `addr-${Date.now()}`,
        fullName: customerName,
        phone: customerPhone,
        addressLine1: 'Customer Shipping Address',
        city: 'City',
        state: 'State',
        pincode: '110001',
        country: 'India',
      },
      billingAddress: billingAddress || shippingAddress,
      orderStatus: 'Order Placed',
      productionStatus: isB2B ? 'Advance Received' : undefined,
      tracking: {
        courierPartner: 'Blue Dart / Delhivery Express',
        trackingNumber: `GB-EXP-${Math.floor(100000 + Math.random() * 900000)}`,
        estimatedDelivery: new Date(Date.now() + 5 * 86400000)
          .toISOString()
          .split('T')[0],
      },
      timeline: [
        {
          status: 'Order Placed',
          timestamp: new Date().toISOString(),
          note: `Order placed online for ${items.length} product(s). Total: ₹${pricing.grandTotal?.toLocaleString()}`,
        },
        {
          status: 'Payment Confirmed',
          timestamp: new Date().toISOString(),
          note: `Payment of ₹${(pricing.advancePaid || pricing.grandTotal)?.toLocaleString()} confirmed via ${payment?.method || 'Razorpay'}.`,
        },
      ],
      quotationId,
      customerNotes,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.orders.unshift(newOrder);

    // Notify Owner / Admin
    db.addNotification(
      'NEW_ORDER',
      `New ${newOrder.customerType} Order #${newOrder.orderNumber}`,
      `${customerName} placed order for ₹${newOrder.pricing.grandTotal.toLocaleString()} (${items.reduce((s: number, i: any) => s + i.quantity, 0)} bags).`,
      `/admin/orders/${newOrder.id}`
    );

    // Send confirmation email
    db.logEmail(
      customerEmail,
      `Order Confirmation #${newOrder.orderNumber} - GB Pvt. Limited`,
      'ORDER_CONFIRMATION',
      `Thank you for your order. We have received payment of ₹${pricing.grandTotal?.toLocaleString()}. Your order is being processed.`
    );

    res.status(201).json(newOrder);
  });

  // Admin Update Order Status
  app.patch('/api/orders/:id/status', (req: Request, res: Response) => {
    const { id } = req.params;
    const { orderStatus, note, courierPartner, trackingNumber, estimatedDelivery } =
      req.body;

    const order = db.orders.find((o) => o.id === id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    if (orderStatus) {
      order.orderStatus = orderStatus;
      order.timeline.push({
        status: orderStatus,
        timestamp: new Date().toISOString(),
        note: note || `Status changed to ${orderStatus}`,
        updatedBy: 'Admin (GB Pvt. Ltd.)',
      });
    }

    if (courierPartner) order.tracking.courierPartner = courierPartner;
    if (trackingNumber) order.tracking.trackingNumber = trackingNumber;
    if (estimatedDelivery) order.tracking.estimatedDelivery = estimatedDelivery;
    order.updatedAt = new Date().toISOString();

    // Log customer email update
    if (orderStatus === 'Dispatched' || orderStatus === 'Delivered') {
      db.logEmail(
        order.customerEmail,
        `Order #${order.orderNumber} ${orderStatus} - Tracking Update`,
        'ORDER_STATUS_UPDATE',
        `Your bag shipment is now ${orderStatus}. Courier: ${order.tracking.courierPartner}, AWB: ${order.tracking.trackingNumber}`
      );
    }

    res.json(order);
  });

  // Admin Update B2B Production Status
  app.patch('/api/orders/:id/production-status', (req: Request, res: Response) => {
    const { id } = req.params;
    const { productionStatus, note } = req.body;

    const order = db.orders.find((o) => o.id === id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    order.productionStatus = productionStatus;
    order.timeline.push({
      status: `Production: ${productionStatus}`,
      timestamp: new Date().toISOString(),
      note: note || `B2B Batch updated to ${productionStatus}`,
      updatedBy: 'Production Head (Gurugram Plant)',
    });
    order.updatedAt = new Date().toISOString();

    res.json(order);
  });

  // ==========================================
  // B2B QUOTATIONS & NEGOTIATIONS
  // ==========================================
  app.get('/api/quotes', (req: Request, res: Response) => {
    const userId = req.headers['x-user-id'] as string;
    const userRole = req.headers['x-user-role'] as string;

    if (userRole === 'SUPER_ADMIN' || userRole === 'ADMIN') {
      return res.json(db.quotations);
    }

    if (userId) {
      const userQuotes = db.quotations.filter((q) => q.userId === userId);
      return res.json(userQuotes);
    }

    res.json(db.quotations);
  });

  app.get('/api/quotes/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    const quote = db.quotations.find((q) => q.id === id || q.quoteNumber === id);
    if (!quote) {
      return res.status(404).json({ error: 'Quotation not found' });
    }
    res.json(quote);
  });

  // Customer Request Bulk Quote
  app.post('/api/quotes', (req: Request, res: Response) => {
    const {
      userId,
      organizationName,
      organizationType,
      contactPerson,
      email,
      phone,
      gstNumber,
      productId,
      requestedQuantity,
      selectedColor,
      selectedSize,
      requiredDeliveryDate,
      deliveryLocation,
      customization,
    } = req.body;

    if (!organizationName || !email || !requestedQuantity || !productId) {
      return res.status(400).json({ error: 'Missing required quotation fields' });
    }

    const prod = db.products.find((p) => p.id === productId);
    const quoteNum = `QUO-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const quoteId = `quo-${Date.now()}`;

    // Auto calculate initial pricing draft based on slabs
    let unitBase = prod ? prod.b2cDiscountPrice : 999;
    if (prod?.b2bPricingSlabs) {
      for (const slab of prod.b2bPricingSlabs) {
        if (
          requestedQuantity >= slab.minQty &&
          (slab.maxQty === null || requestedQuantity <= slab.maxQty)
        ) {
          unitBase = slab.pricePerUnit;
          break;
        }
      }
    }

    const subtotal = unitBase * requestedQuantity;
    const customUnitFee = customization?.required ? 35 : 0;
    const totalCustom = customUnitFee * requestedQuantity;
    const tax = Math.round((subtotal + totalCustom) * 0.18);
    const grandTotal = subtotal + totalCustom + tax;

    const newQuote: Quotation = {
      id: quoteId,
      quoteNumber: quoteNum,
      userId: userId || `usr-${Date.now()}`,
      organizationName,
      organizationType: organizationType || 'Coaching Institute',
      contactPerson: contactPerson || 'Procurement Officer',
      email,
      phone: phone || '+91 99999 99999',
      gstNumber,
      productId,
      productName: prod ? prod.name : 'Custom Institutional Bag',
      productImage: prod
        ? prod.images[0]
        : 'https://images.unsplash.com/photo-1577733966973-d680bffd2e80?w=800&auto=format&fit=crop&q=80',
      productSku: prod ? prod.sku : 'GB-CUSTOM-BAG',
      requestedQuantity: Number(requestedQuantity),
      selectedColor: selectedColor || 'Classic Navy',
      selectedSize: selectedSize || 'Standard (32L)',
      requiredDeliveryDate:
        requiredDeliveryDate ||
        new Date(Date.now() + 20 * 86400000).toISOString().split('T')[0],
      deliveryLocation: deliveryLocation || {
        city: 'City',
        state: 'State',
        pincode: '110001',
      },
      customization: {
        required: Boolean(customization?.required),
        logoUrl: customization?.logoUrl,
        logoFileName: customization?.logoFileName || 'organization_logo.png',
        printingType: customization?.printingType || 'Screen Printing',
        brandingPosition: customization?.brandingPosition || 'Front Center',
        packagingType: customization?.packagingType || 'Bulk Master Carton',
        specialInstructions: customization?.specialInstructions || '',
      },
      quoteStatus: 'New',
      pricingBreakdown: {
        basePricePerUnit: unitBase,
        bulkDiscountPercent: 10,
        discountedUnitPrice: unitBase,
        subtotal,
        customizationChargePerUnit: customUnitFee,
        totalCustomizationCharge: totalCustom,
        packagingCharge: 0,
        shippingEstimate: 3500,
        gstRatePercent: 18,
        gstAmount: tax,
        grandTotal: grandTotal + 3500,
        advanceRequirementPercent: 40,
        advancePayable: Math.round((grandTotal + 3500) * 0.4),
        balancePayable: Math.round((grandTotal + 3500) * 0.6),
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.quotations.unshift(newQuote);

    // Notify Admin
    db.addNotification(
      'NEW_QUOTE',
      `New B2B Quote Request: ${organizationName}`,
      `${contactPerson} requested quotation for ${requestedQuantity} units of ${newQuote.productName}.`,
      `/admin/quotes/${newQuote.id}`
    );

    // Email to customer
    db.logEmail(
      email,
      `Quotation Request Received - ${quoteNum}`,
      'B2B_QUOTE_SUBMITTED',
      `Dear ${contactPerson}, we have received your quotation request for ${requestedQuantity} bags for ${organizationName}. Our sales director is reviewing it.`
    );

    res.status(201).json(newQuote);
  });

  // Admin Update / Issue Formal Quotation Pricing
  app.patch('/api/quotes/:id/admin-pricing', (req: Request, res: Response) => {
    const { id } = req.params;
    const {
      pricingBreakdown,
      validityDate,
      paymentTerms,
      estimatedProductionDays,
      estimatedDeliveryDate,
      adminRemarks,
      quoteStatus,
    } = req.body;

    const quote = db.quotations.find((q) => q.id === id);
    if (!quote) {
      return res.status(404).json({ error: 'Quotation not found' });
    }

    if (pricingBreakdown) quote.pricingBreakdown = pricingBreakdown;
    if (validityDate) quote.validityDate = validityDate;
    if (paymentTerms) quote.paymentTerms = paymentTerms;
    if (estimatedProductionDays)
      quote.estimatedProductionDays = Number(estimatedProductionDays);
    if (estimatedDeliveryDate) quote.estimatedDeliveryDate = estimatedDeliveryDate;
    if (adminRemarks) quote.adminRemarks = adminRemarks;
    quote.quoteStatus = quoteStatus || 'Quotation Sent';
    quote.updatedAt = new Date().toISOString();

    // Send email to B2B customer
    db.logEmail(
      quote.email,
      `Formal Quotation Generated #${quote.quoteNumber} - GB Pvt. Limited`,
      'B2B_QUOTE_GENERATED',
      `Dear ${quote.contactPerson}, your bulk quotation for ${quote.requestedQuantity} bags is now ready on the GB Portal. Total: ₹${quote.pricingBreakdown?.grandTotal?.toLocaleString()}.`
    );

    res.json(quote);
  });

  // Customer Action (Accept, Reject, Negotiate)
  app.patch('/api/quotes/:id/customer-action', (req: Request, res: Response) => {
    const { id } = req.params;
    const { action, notes } = req.body; // 'accept' | 'reject' | 'negotiate'

    const quote = db.quotations.find((q) => q.id === id);
    if (!quote) {
      return res.status(404).json({ error: 'Quotation not found' });
    }

    if (action === 'accept') {
      quote.quoteStatus = 'Accepted';
      db.addNotification(
        'QUOTE_ACCEPTED',
        `Quotation Accepted: ${quote.organizationName}`,
        `${quote.contactPerson} accepted quote ${quote.quoteNumber} (₹${quote.pricingBreakdown?.grandTotal?.toLocaleString()}).`,
        `/admin/quotes/${quote.id}`
      );
    } else if (action === 'reject') {
      quote.quoteStatus = 'Rejected';
    } else if (action === 'negotiate') {
      quote.quoteStatus = 'Negotiation';
      quote.customerNegotiationNotes = notes;
      db.addNotification(
        'NEW_QUOTE',
        `Quote Modification Requested: ${quote.organizationName}`,
        `Customer note: "${notes || 'Requested revised quotation'}"`,
        `/admin/quotes/${quote.id}`
      );
    }

    quote.updatedAt = new Date().toISOString();
    res.json(quote);
  });

  // Convert Quote to B2B Production Order
  app.post('/api/quotes/:id/convert-to-order', (req: Request, res: Response) => {
    const { id } = req.params;
    const { advanceAmount, paymentMethod, transactionId } = req.body;

    const quote = db.quotations.find((q) => q.id === id);
    if (!quote) {
      return res.status(404).json({ error: 'Quotation not found' });
    }

    const orderNum = `GB-B2B-${Math.floor(10000 + Math.random() * 90000)}`;
    const orderId = `ord-b2b-${Date.now()}`;

    const grandTotal = quote.pricingBreakdown?.grandTotal || 200000;
    const advPaid = advanceAmount || quote.pricingBreakdown?.advancePayable || Math.round(grandTotal * 0.4);
    const balDue = grandTotal - advPaid;

    const newOrder: Order = {
      id: orderId,
      orderNumber: orderNum,
      userId: quote.userId || `usr-b2b-${Date.now()}`,
      customerName: quote.contactPerson,
      customerEmail: quote.email,
      customerPhone: quote.phone,
      customerType: 'B2B',
      organizationName: quote.organizationName,
      organizationType: quote.organizationType,
      gstNumber: quote.gstNumber,
      items: [
        {
          productId: quote.productId,
          productName: quote.productName,
          productImage: quote.productImage,
          sku: quote.productSku,
          unitPrice: quote.pricingBreakdown?.discountedUnitPrice || 500,
          quantity: quote.requestedQuantity,
          total: quote.pricingBreakdown?.subtotal || 200000,
          color: quote.selectedColor,
          size: quote.selectedSize,
          isCustomized: quote.customization.required,
          customizationDetails: {
            logoUrl: quote.customization.logoUrl,
            printingType: quote.customization.printingType,
            position: quote.customization.brandingPosition,
            notes: quote.customization.specialInstructions,
          },
        },
      ],
      pricing: {
        subtotal: quote.pricingBreakdown?.subtotal || 200000,
        discount:
          (quote.pricingBreakdown?.basePricePerUnit || 600) * quote.requestedQuantity -
          (quote.pricingBreakdown?.subtotal || 200000),
        customizationCharge: quote.pricingBreakdown?.totalCustomizationCharge || 0,
        shipping: quote.pricingBreakdown?.shippingEstimate || 3500,
        gstTax: quote.pricingBreakdown?.gstAmount || 36000,
        grandTotal: grandTotal,
        advancePaid: advPaid,
        balanceDue: balDue,
      },
      payment: {
        method: paymentMethod || 'BankTransfer',
        status: 'ADVANCE_PAID',
        transactionId: transactionId || `TXN_ADV_${Math.random().toString(36).substring(2, 9)}`,
        paidAt: new Date().toISOString(),
      },
      shippingAddress: {
        id: `addr-b2b-${Date.now()}`,
        fullName: quote.contactPerson,
        phone: quote.phone,
        addressLine1: quote.deliveryLocation.fullAddress || `${quote.deliveryLocation.city}, ${quote.deliveryLocation.state}`,
        city: quote.deliveryLocation.city,
        state: quote.deliveryLocation.state,
        pincode: quote.deliveryLocation.pincode,
        country: 'India',
        type: 'School/Institute',
      },
      billingAddress: {
        id: `addr-b2b-${Date.now()}`,
        fullName: quote.organizationName,
        phone: quote.phone,
        addressLine1: quote.deliveryLocation.fullAddress || `${quote.deliveryLocation.city}, ${quote.deliveryLocation.state}`,
        city: quote.deliveryLocation.city,
        state: quote.deliveryLocation.state,
        pincode: quote.deliveryLocation.pincode,
        country: 'India',
        type: 'School/Institute',
      },
      orderStatus: 'Processing',
      productionStatus: 'Advance Received',
      tracking: {
        courierPartner: 'VRL Logistics / TCI Freight',
        trackingNumber: `VRL-BULK-${Math.floor(100000 + Math.random() * 900000)}`,
        estimatedDelivery: quote.estimatedDeliveryDate || quote.requiredDeliveryDate,
      },
      timeline: [
        {
          status: 'Quotation Approved',
          timestamp: new Date().toISOString(),
          note: `Quotation ${quote.quoteNumber} approved by ${quote.contactPerson}.`,
        },
        {
          status: 'Advance Payment Received',
          timestamp: new Date().toISOString(),
          note: `Advance payment of ₹${advPaid.toLocaleString()} received via ${paymentMethod || 'Bank Transfer'}. Order queued for bulk production.`,
        },
      ],
      quotationId: quote.id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.orders.unshift(newOrder);
    quote.quoteStatus = 'Converted to Order';
    quote.orderId = newOrder.id;
    quote.updatedAt = new Date().toISOString();

    db.addNotification(
      'NEW_ORDER',
      `New B2B Bulk Order Created #${orderNum}`,
      `Order created from Quote ${quote.quoteNumber} for ${quote.requestedQuantity} bags. Advance: ₹${advPaid.toLocaleString()}`,
      `/admin/orders/${newOrder.id}`
    );

    res.status(201).json({ success: true, order: newOrder, quote });
  });

  // ==========================================
  // RAZORPAY / PAYMENT GATEWAY SIMULATION
  // ==========================================
  app.post('/api/payments/create-order', (req: Request, res: Response) => {
    const { amount, currency, receipt } = req.body;
    const rzpOrderId = `order_${Math.random().toString(36).substring(2, 14)}`;

    res.json({
      success: true,
      id: rzpOrderId,
      amount: amount * 100, // in paise
      currency: currency || 'INR',
      receipt: receipt || `rcpt_${Date.now()}`,
      key: 'rzp_live_GB_Bags_Production',
    });
  });

  app.post('/api/payments/verify', (req: Request, res: Response) => {
    const { razorpay_order_id, razorpay_payment_id } = req.body;
    // Simulate instantaneous verification
    res.json({
      success: true,
      verified: true,
      transactionId: razorpay_payment_id || `pay_${Math.random().toString(36).substring(2, 12)}`,
      timestamp: new Date().toISOString(),
    });
  });

  // ==========================================
  // REVIEWS & RATINGS
  // ==========================================
  app.get('/api/reviews', (req: Request, res: Response) => {
    const { productId } = req.query;
    if (productId) {
      return res.json(db.reviews.filter((r) => r.productId === productId));
    }
    res.json(db.reviews);
  });

  app.post('/api/reviews', (req: Request, res: Response) => {
    const { productId, userId, userName, rating, title, comment } = req.body;
    if (!productId || !rating || !comment) {
      return res.status(400).json({ error: 'Missing required review fields' });
    }

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      productId,
      userId: userId || 'anon',
      userName: userName || 'Verified Buyer',
      rating: Number(rating) || 5,
      title: title || 'Great Quality Bag',
      comment,
      verifiedPurchase: true,
      createdAt: new Date().toISOString(),
    };

    db.reviews.unshift(newReview);

    // Update product rating average
    const prod = db.products.find((p) => p.id === productId);
    if (prod) {
      const prodReviews = db.reviews.filter((r) => r.productId === productId);
      const avg =
        prodReviews.reduce((sum, r) => sum + r.rating, 0) / prodReviews.length;
      prod.rating = Number(avg.toFixed(1));
      prod.reviewCount = prodReviews.length;
    }

    res.status(201).json(newReview);
  });

  // ==========================================
  // SUPPORT TICKETS
  // ==========================================
  app.get('/api/tickets', (req: Request, res: Response) => {
    const userId = req.headers['x-user-id'] as string;
    const userRole = req.headers['x-user-role'] as string;

    if (userRole === 'SUPER_ADMIN' || userRole === 'ADMIN') {
      return res.json(db.supportTickets);
    }
    if (userId) {
      return res.json(db.supportTickets.filter((t) => t.userId === userId));
    }
    res.json(db.supportTickets);
  });

  app.post('/api/tickets', (req: Request, res: Response) => {
    const {
      userId,
      userName,
      userEmail,
      userType,
      category,
      subject,
      message,
      relatedOrderId,
    } = req.body;

    const newTicket: SupportTicket = {
      id: `tkt-${Date.now()}`,
      ticketNumber: `TKT-${Math.floor(1000 + Math.random() * 9000)}`,
      userId: userId || 'guest',
      userName: userName || 'Customer',
      userEmail: userEmail || 'customer@example.com',
      userType: userType || 'B2C',
      category: category || 'General Enquiry',
      subject: subject || 'Support Enquiry',
      message: message || '',
      relatedOrderId,
      status: 'Open',
      priority: 'Medium',
      replies: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.supportTickets.unshift(newTicket);

    db.addNotification(
      'NEW_TICKET',
      `New Support Ticket: #${newTicket.ticketNumber}`,
      `${userName} created a ticket regarding "${subject}".`,
      '/admin/support'
    );

    res.status(201).json(newTicket);
  });

  app.post('/api/tickets/:id/reply', (req: Request, res: Response) => {
    const { id } = req.params;
    const { sender, senderRole, message } = req.body;

    const ticket = db.supportTickets.find((t) => t.id === id);
    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    ticket.replies.push({
      id: `rep-${Date.now()}`,
      sender: sender || 'GB Support Executive',
      senderRole: senderRole || 'ADMIN',
      message,
      timestamp: new Date().toISOString(),
    });

    if (senderRole === 'ADMIN') {
      ticket.status = 'In Progress';
    }
    ticket.updatedAt = new Date().toISOString();

    res.json(ticket);
  });

  app.patch('/api/tickets/:id/status', (req: Request, res: Response) => {
    const { id } = req.params;
    const { status } = req.body;

    const ticket = db.supportTickets.find((t) => t.id === id);
    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    ticket.status = status;
    ticket.updatedAt = new Date().toISOString();
    res.json(ticket);
  });

  // ==========================================
  // ADMIN DASHBOARD ANALYTICS
  // ==========================================
  app.get('/api/admin/dashboard', (req: Request, res: Response) => {
    const totalOrders = db.orders.length;
    const b2cOrders = db.orders.filter((o) => o.customerType === 'B2C');
    const b2bOrders = db.orders.filter((o) => o.customerType === 'B2B');

    const totalSales = db.orders.reduce(
      (sum, o) => sum + o.pricing.grandTotal,
      0
    );
    const b2cSales = b2cOrders.reduce((sum, o) => sum + o.pricing.grandTotal, 0);
    const b2bSales = b2bOrders.reduce((sum, o) => sum + o.pricing.grandTotal, 0);

    const pendingOrdersCount = db.orders.filter(
      (o) => o.orderStatus === 'Order Placed' || o.orderStatus === 'Processing'
    ).length;

    const lowStockProducts = db.products.filter(
      (p) => p.stock <= p.lowStockThreshold
    );

    const pendingQuotesCount = db.quotations.filter(
      (q) => q.quoteStatus === 'New' || q.quoteStatus === 'Negotiation'
    ).length;

    // Category Sales breakdown
    const categorySalesMap: Record<string, number> = {};
    for (const order of db.orders) {
      for (const item of order.items) {
        const prod = db.products.find((p) => p.id === item.productId);
        const cat = prod?.category || 'Other';
        categorySalesMap[cat] = (categorySalesMap[cat] || 0) + item.total;
      }
    }

    // Best sellers
    const productSalesMap: Record<
      string,
      { name: string; sku: string; units: number; revenue: number; image: string }
    > = {};
    for (const order of db.orders) {
      for (const item of order.items) {
        if (!productSalesMap[item.productId]) {
          productSalesMap[item.productId] = {
            name: item.productName,
            sku: item.sku,
            units: 0,
            revenue: 0,
            image: item.productImage,
          };
        }
        productSalesMap[item.productId].units += item.quantity;
        productSalesMap[item.productId].revenue += item.total;
      }
    }

    const bestSellingList = Object.values(productSalesMap).sort(
      (a, b) => b.revenue - a.revenue
    );

    res.json({
      metrics: {
        totalRevenue: totalSales,
        b2cRevenue: b2cSales,
        b2bRevenue: b2bSales,
        todaySales: 34500,
        monthSales: totalSales,
        totalOrders,
        b2cOrdersCount: b2cOrders.length,
        b2bOrdersCount: b2bOrders.length,
        pendingOrdersCount,
        pendingQuotesCount,
        totalProductsCount: db.products.length,
        lowStockCount: lowStockProducts.length,
        totalB2CCustomers: db.users.filter((u) => u.role === 'B2C_CUSTOMER').length,
        totalB2BOrganizations: db.organizations.length,
      },
      lowStockProducts,
      recentOrders: db.orders.slice(0, 8),
      recentQuotes: db.quotations.slice(0, 8),
      categorySales: categorySalesMap,
      bestSellers: bestSellingList.slice(0, 5),
      notifications: db.notifications.slice(0, 10),
    });
  });

  // Admin Notifications
  app.get('/api/admin/notifications', (req: Request, res: Response) => {
    res.json(db.notifications);
  });

  app.patch('/api/admin/notifications/:id/read', (req: Request, res: Response) => {
    const notif = db.notifications.find((n) => n.id === req.params.id);
    if (notif) notif.read = true;
    res.json({ success: true });
  });

  app.post('/api/admin/notifications/mark-all-read', (req: Request, res: Response) => {
    db.notifications.forEach((n) => (n.read = true));
    res.json({ success: true });
  });

  // Admin Customers & Organizations
  app.get('/api/admin/customers', (req: Request, res: Response) => {
    const b2cList = db.users
      .filter((u) => u.role === 'B2C_CUSTOMER')
      .map((u) => {
        const userOrders = db.orders.filter((o) => o.userId === u.id);
        const totalSpent = userOrders.reduce(
          (sum, o) => sum + o.pricing.grandTotal,
          0
        );
        const lastOrder = userOrders[0]?.createdAt || u.createdAt;
        return {
          ...u,
          ordersCount: userOrders.length,
          totalSpent,
          lastOrderDate: lastOrder,
        };
      });

    const b2bList = db.organizations.map((org) => {
      const orgOrders = db.orders.filter(
        (o) => o.organizationName === org.name || o.userId === org.id
      );
      const totalSpent = orgOrders.reduce(
        (sum, o) => sum + o.pricing.grandTotal,
        0
      );
      return {
        ...org,
        ordersCount: orgOrders.length,
        totalSpent: totalSpent || org.totalBusinessValue,
      };
    });

    res.json({ b2c: b2cList, b2b: b2bList });
  });

  // Admin Email Logs
  app.get('/api/admin/email-logs', (req: Request, res: Response) => {
    res.json(db.emailLogs);
  });

  // Settings
  app.get('/api/settings', (req: Request, res: Response) => {
    res.json(db.settings);
  });

  app.put('/api/settings', (req: Request, res: Response) => {
    db.settings = { ...db.settings, ...req.body };
    res.json({ success: true, settings: db.settings });
  });

  // ==========================================
  // VITE / STATIC CLIENT MIDDLEWARE
  // ==========================================
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`GB Pvt. Limited Backend running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
