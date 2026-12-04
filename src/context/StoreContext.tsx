import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Product,
  CartItem,
  BottleVolume,
  Order,
  OrderStatus,
  Currency,
  ToastMessage,
  ScentFamily,
  ProductFormat,
  Gender,
  ScentNoteTag,
  BrandConfig
} from '../types';
import {
  INITIAL_PERFUMES,
  INITIAL_ORDERS,
  PROMO_CODES,
  COMPLIMENTARY_SAMPLES_LIST
} from '../data/perfumes';

export type AppView =
  | 'home'
  | 'shop'
  | 'product'
  | 'account'
  | 'admin'
  | 'about'
  | 'customer-care'
  | 'order-confirmation';

export type CategoryFilter =
  | 'All'
  | 'Bestsellers'
  | 'New Arrivals'
  | 'Aghori Barbershop'
  | ProductFormat
  | ScentFamily;

interface StoreContextType {
  // Navigation & Views
  activeView: AppView;
  setActiveView: (view: AppView) => void;
  selectedProductId: string | null;
  openProductDetail: (id: string) => void;
  selectedOrder: Order | null;
  setSelectedOrder: (order: Order | null) => void;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  isSearchModalOpen: boolean;
  setIsSearchModalOpen: (open: boolean) => void;
  isCheckoutModalOpen: boolean;
  setIsCheckoutModalOpen: (open: boolean) => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  quickviewProduct: Product | null;
  setQuickviewProduct: (product: Product | null) => void;

  // Catalog Filters
  activeCategoryFilter: CategoryFilter;
  setActiveCategoryFilter: (cat: CategoryFilter) => void;
  activeGenderFilter: Gender | 'All';
  setActiveGenderFilter: (gender: Gender | 'All') => void;
  activeNoteFilter: ScentNoteTag | 'All';
  setActiveNoteFilter: (note: ScentNoteTag | 'All') => void;
  navigateToCatalog: (options?: {
    category?: CategoryFilter;
    gender?: Gender | 'All';
    note?: ScentNoteTag | 'All';
  }) => void;

  // User Session
  currentUser: {
    id?: number;
    name: string;
    email: string;
    picture?: string | null;
    google_id?: string | null;
    authProvider?: 'google' | 'email';
  } | null;
  loginUser: (
    name: string,
    email: string,
    extra?: {
      id?: number;
      picture?: string | null;
      google_id?: string | null;
      authProvider?: 'google' | 'email';
      sessionToken?: string;
    }
  ) => void;
  logoutUser: () => void;

  // Catalog
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  resetDefaultProducts: () => void;

  // Brand & Identity Configuration
  brandConfig: BrandConfig;
  updateBrandConfig: (updates: Partial<BrandConfig>) => void;
  resetBrandConfig: () => void;

  // Cart & Automatic Slab Discounts
  cart: CartItem[];
  addToCart: (
    product: Product,
    volume?: BottleVolume,
    quantity?: number,
    samples?: string[],
    engraving?: string
  ) => void;
  updateCartQuantity: (itemId: string, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  autoDiscountPercent: number;
  effectiveDiscountPercent: number;
  effectiveDiscountAmount: number;
  effectiveDiscountLabel: string;

  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  // Orders
  orders: Order[];
  placeOrder: (orderData: {
    items: CartItem[];
    subtotal: number;
    discount: number;
    promoCode?: string;
    shippingFee: number;
    total: number;
    deliveryMethod: 'standard' | 'express';
    customer: Order['customer'];
    paymentMethod: 'card' | 'upi' | 'cod';
  }) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;

  // Currency
  currency: Currency;
  setCurrency: (c: Currency) => void;
  formatPrice: (priceInINR: number) => string;
  convertPrice: (priceInINR: number) => number;
  getProductBasePrice: (product: Product) => number;

  // Promo code
  activePromo: { code: string; discountPercent: number; description: string } | null;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  removePromoCode: () => void;

  // Toasts
  toasts: ToastMessage[];
  showToast: (title: string, description?: string, type?: 'success' | 'info' | 'error') => void;
  dismissToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const CURRENCY_RATES: Record<Currency, { rate: number; symbol: string; prefix: boolean }> = {
  INR: { rate: 1.0, symbol: 'Rs. ', prefix: true },
  USD: { rate: 0.012, symbol: '$', prefix: true },
  EUR: { rate: 0.011, symbol: '€', prefix: false }
};

export const DEFAULT_BRAND_CONFIG: BrandConfig = {
  brandName: 'DAL AL AREEJ',
  shortMonogram: 'DAA',
  tagline: 'A Symphony of Fragrance',
  description:
    'Indulge in the enchanting world of perfumes with Dal Al Areej, the best perfume brand in India. Whether you seek a captivating perfume for men or a mesmerizing fragrance for women, our curated collection has something for everyone.',
  logoUrl: '',
  logoDisplayMode: 'logo-and-text',
  logoHeightPx: 36,
  primaryAccentColor: '#C59B56',
  announcementMessages: [
    'Free Shipping above 999 INR',
    'FLAT 10% OFF On Orders above 1499 INR',
    'FLAT 20% OFF On Orders above 2499 INR (Automatically Applied)',
    'COD Eligible Above 999 INR'
  ],
  copyrightText: 'All rights reserved - Dal Al Areej Formulations Pvt Ltd',
  instagramHandle: '@dalalareej',
  supportEmail: 'care@dalalareej.com',
  studioLocation: 'Indore, Madhya Pradesh, India'
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation
  const [activeView, setActiveView] = useState<AppView>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>('em5-opulent-patchouli');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [quickviewProduct, setQuickviewProduct] = useState<Product | null>(null);

  // Filters
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<CategoryFilter>('All');
  const [activeGenderFilter, setActiveGenderFilter] = useState<Gender | 'All'>('All');
  const [activeNoteFilter, setActiveNoteFilter] = useState<ScentNoteTag | 'All'>('All');

  // Auth User
  const [currentUser, setCurrentUser] = useState<{
    id?: number;
    name: string;
    email: string;
    picture?: string | null;
    google_id?: string | null;
    authProvider?: 'google' | 'email';
  } | null>(() => {
    try {
      const saved = localStorage.getItem('em5_v2_user');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Purge legacy hardcoded mock account ('aarav.sharma@gmail.com') that had no real Google ID or authProvider
        if (
          parsed &&
          parsed.email === 'aarav.sharma@gmail.com' &&
          !parsed.google_id &&
          !parsed.authProvider
        ) {
          localStorage.removeItem('em5_v2_user');
          return null;
        }
        return parsed;
      }
    } catch {
      // ignore
    }
    return null;
  });

  // Verify backend session cookie / token on mount
  useEffect(() => {
    let cancelled = false;
    const verifyBackendSession = async () => {
      try {
        const token = localStorage.getItem('dal_session_token');
        const headers: Record<string, string> = {};
        if (token) {
          headers['Authorization'] = `Bearer ${token}`;
        }
        const res = await fetch('/api/auth/me', {
          method: 'GET',
          headers,
          credentials: 'include',
        });
        if (res.ok) {
          const data = await res.json();
          if (!cancelled && data?.user) {
            setCurrentUser(data.user);
            localStorage.setItem('em5_v2_user', JSON.stringify(data.user));
          }
        } else if (token) {
          // Backend session expired or invalid
          localStorage.removeItem('dal_session_token');
        }
      } catch {
        // Ignore network error during initial check
      }
    };
    verifyBackendSession();
    return () => {
      cancelled = true;
    };
  }, []);

  // Brand Configuration from localStorage
  const [brandConfig, setBrandConfig] = useState<BrandConfig>(() => {
    try {
      const saved = localStorage.getItem('em5_v2_brand_config');
      if (saved) {
        const parsed = JSON.parse(saved);
        const migratedDescription =
          typeof parsed.description === 'string'
            ? parsed.description.replace(/House of EM5/gi, 'Dal Al Areej')
            : DEFAULT_BRAND_CONFIG.description;
        return {
          ...DEFAULT_BRAND_CONFIG,
          ...parsed,
          description: migratedDescription,
        };
      }
    } catch (e) {
      console.error('Error loading brand config:', e);
    }
    return DEFAULT_BRAND_CONFIG;
  });

  useEffect(() => {
    try {
      localStorage.setItem('em5_v2_brand_config', JSON.stringify(brandConfig));
      if (typeof document !== 'undefined') {
        document.title = `${brandConfig.brandName} | ${brandConfig.tagline}`;
      }
    } catch (e) {
      console.error('Error saving brand config:', e);
    }
  }, [brandConfig]);

  // Products from localStorage
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('em5_v2_products');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Error loading products from storage:', e);
    }
    return INITIAL_PERFUMES;
  });

  useEffect(() => {
    try {
      localStorage.setItem('em5_v2_products', JSON.stringify(products));
    } catch (e) {
      console.error('Error saving products:', e);
    }
  }, [products]);

  // Cart from localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('em5_v2_cart');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error loading cart:', e);
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem('em5_v2_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Error saving cart:', e);
    }
  }, [cart]);

  // Wishlist from localStorage
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('em5_v2_wishlist');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error loading wishlist:', e);
    }
    return ['em5-opulent-patchouli', 'em5-tygar-edp'];
  });

  useEffect(() => {
    try {
      localStorage.setItem('em5_v2_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error('Error saving wishlist:', e);
    }
  }, [wishlist]);

  // Orders from localStorage
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('em5_v2_orders');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error loading orders:', e);
    }
    return INITIAL_ORDERS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('em5_v2_orders', JSON.stringify(orders));
    } catch (e) {
      console.error('Error saving orders:', e);
    }
  }, [orders]);

  // Currency
  const [currency, setCurrency] = useState<Currency>('INR');

  // Promo
  const [activePromo, setActivePromo] = useState<{
    code: string;
    discountPercent: number;
    description: string;
  } | null>(null);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (title: string, description?: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    const newToast: ToastMessage = { id, title, description, type };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Auth handlers
  const loginUser = (
    name: string,
    email: string,
    extra?: {
      id?: number;
      picture?: string | null;
      google_id?: string | null;
      authProvider?: 'google' | 'email';
      sessionToken?: string;
    }
  ) => {
    const userObj = {
      id: extra?.id,
      name,
      email,
      picture: extra?.picture ?? null,
      google_id: extra?.google_id ?? null,
      authProvider: extra?.authProvider ?? 'email',
    };
    setCurrentUser(userObj);
    try {
      localStorage.setItem('em5_v2_user', JSON.stringify(userObj));
      if (extra?.sessionToken) {
        localStorage.setItem('dal_session_token', extra.sessionToken);
      }
    } catch {
      // ignore
    }
    setIsAuthModalOpen(false);
    showToast(
      `Welcome to ${brandConfig.brandName}`,
      `Signed in as ${name} (${email}). Your cart items are preserved.`,
      'success'
    );
  };

  const logoutUser = () => {
    // 1. Disable Google Identity Services auto-select so next login always prompts account selection
    try {
      const win = window as unknown as {
        google?: {
          accounts?: {
            id?: {
              disableAutoSelect?: () => void;
              cancel?: () => void;
            };
          };
        };
      };
      win.google?.accounts?.id?.disableAutoSelect?.();
      win.google?.accounts?.id?.cancel?.();
    } catch {
      // ignore
    }

    // 2. Clear backend session cookie and server session
    try {
      const token = localStorage.getItem('dal_session_token');
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      fetch('/api/auth/logout', {
        method: 'POST',
        headers,
        credentials: 'include',
      }).catch(() => {
        // ignore network errors on logout
      });
    } catch {
      // ignore
    }

    // 3. Clear client auth state
    setCurrentUser(null);
    try {
      localStorage.removeItem('em5_v2_user');
      localStorage.removeItem('dal_session_token');
    } catch {
      // ignore
    }
    showToast('Signed Out', 'You have been signed out and your Google session has been cleared.', 'info');
  };

  // Navigation helpers
  const openProductDetail = (id: string) => {
    setSelectedProductId(id);
    setActiveView('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToCatalog = (options?: {
    category?: CategoryFilter;
    gender?: Gender | 'All';
    note?: ScentNoteTag | 'All';
  }) => {
    setActiveCategoryFilter(options?.category ?? 'All');
    setActiveGenderFilter(options?.gender ?? 'All');
    setActiveNoteFilter(options?.note ?? 'All');
    setActiveView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Price helpers
  const getProductBasePrice = (product: Product): number => {
    return (
      product.volumePrices[product.defaultVolume] ??
      Object.values(product.volumePrices).find((v) => typeof v === 'number') ??
      0
    );
  };

  const convertPrice = (priceInINR: number): number => {
    const rate = CURRENCY_RATES[currency].rate;
    const raw = Math.round(priceInINR * rate);
    return priceInINR > 0 && raw === 0 ? 1 : raw;
  };

  const formatPrice = (priceInINR: number): string => {
    const config = CURRENCY_RATES[currency];
    const converted = convertPrice(priceInINR);
    const locale = currency === 'INR' ? 'en-IN' : 'en-US';
    const formatted = converted.toLocaleString(locale);
    return config.prefix ? `${config.symbol}${formatted}` : `${formatted} ${config.symbol}`;
  };

  // Cart operations
  const addToCart = (
    product: Product,
    volume?: BottleVolume,
    quantity: number = 1,
    samples: string[] = [COMPLIMENTARY_SAMPLES_LIST[0], COMPLIMENTARY_SAMPLES_LIST[1]],
    engraving?: string
  ) => {
    if (!product.inStock || product.actionType === 'sold-out') {
      showToast('Sold Out', `${product.name} is currently out of stock.`, 'error');
      return;
    }
    const selectedVolume = volume || product.defaultVolume;
    const itemId = `${product.id}-${selectedVolume}`;
    const unitPrice = product.volumePrices[selectedVolume] ?? getProductBasePrice(product);

    setCart((prev) => {
      const existing = prev.find((item) => item.id === itemId);
      if (existing) {
        return prev.map((item) =>
          item.id === itemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          id: itemId,
          product,
          selectedVolume,
          quantity,
          unitPrice,
          complimentarySamples: samples,
          engravingText: engraving
        }
      ];
    });

    showToast(
      'Added to Cart',
      `${product.name} (${selectedVolume}) added to your shopping bag.`,
      'success'
    );
  };

  const updateCartQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (itemId: string) => {
    const item = cart.find((i) => i.id === itemId);
    setCart((prev) => prev.filter((i) => i.id !== itemId));
    if (item) {
      showToast('Removed from Cart', `${item.product.name} removed from your bag.`, 'info');
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);

  // Automatic Tiered Discount Logic
  const autoDiscountPercent =
    cartSubtotal >= 2499 ? 20 : cartSubtotal >= 1499 ? 10 : 0;

  const promoDiscountPercent = activePromo ? activePromo.discountPercent : 0;
  const effectiveDiscountPercent = Math.max(autoDiscountPercent, promoDiscountPercent);
  const effectiveDiscountAmount = Math.round((cartSubtotal * effectiveDiscountPercent) / 100);

  const effectiveDiscountLabel =
    effectiveDiscountPercent === 0
      ? ''
      : autoDiscountPercent >= promoDiscountPercent
      ? `Automatic Slab Discount (${autoDiscountPercent}% OFF)`
      : `Promo Code ${activePromo?.code} (${promoDiscountPercent}% OFF)`;

  // Wishlist
  const toggleWishlist = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from Wishlist', `${product?.name || 'Item'} removed.`, 'info');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Saved to Wishlist', `${product?.name || 'Item'} saved to your wishlist.`, 'success');
        return [...prev, productId];
      }
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  // Promo code
  const applyPromoCode = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    const promo = PROMO_CODES[cleanCode];
    if (promo) {
      setActivePromo({
        code: cleanCode,
        discountPercent: promo.discountPercent,
        description: promo.description
      });
      showToast('Promo Code Applied', `${promo.discountPercent}% discount activated (${cleanCode}).`, 'success');
      return { success: true, message: `${promo.discountPercent}% discount activated` };
    }
    showToast('Invalid Promo Code', 'Try EM510, EM515, or EM520.', 'error');
    return { success: false, message: 'Invalid or expired promo code' };
  };

  const removePromoCode = () => {
    setActivePromo(null);
    showToast('Code Removed', 'Manual promo code removed.', 'info');
  };

  // Orders
  const placeOrder = (orderData: {
    items: CartItem[];
    subtotal: number;
    discount: number;
    promoCode?: string;
    shippingFee: number;
    total: number;
    deliveryMethod: 'standard' | 'express';
    customer: Order['customer'];
    paymentMethod: 'card' | 'upi' | 'cod';
  }): Order => {
    const newOrderId = `DAA-${Math.floor(100000 + Math.random() * 900000)}`;
    const newTracking = `BLUEDART-DAA-${Math.floor(10000 + Math.random() * 90000)}`;

    const newOrder: Order = {
      id: newOrderId,
      date: new Date().toLocaleDateString('en-IN', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
      }),
      items: orderData.items,
      subtotal: orderData.subtotal,
      discount: orderData.discount,
      promoCode: orderData.promoCode,
      shippingFee: orderData.shippingFee,
      total: orderData.total,
      deliveryMethod: orderData.deliveryMethod,
      customer: orderData.customer,
      paymentMethod: orderData.paymentMethod,
      status: 'Processing',
      estimatedDelivery:
        orderData.deliveryMethod === 'express'
          ? 'Express Air Dispatch: 1–2 Business Days'
          : 'Pan-India Courier: 3–5 Business Days',
      trackingNumber: newTracking
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    setSelectedOrder(newOrder);
    setActiveView('order-confirmation');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    showToast('Order Confirmed', `Order #${newOrderId} placed successfully.`, 'success');
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    showToast('Order Status Updated', `Order #${orderId} marked as ${status}.`, 'info');
  };

  // Catalog management
  const addProduct = (product: Product) => {
    setProducts((prev) => [product, ...prev]);
    showToast('Fragrance Added', `${product.name} added to the catalog.`, 'success');
  };

  const updateProduct = (updated: Product) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updated.id ? updated : p))
    );
    showToast('Product Updated', `${updated.name} specifications saved.`, 'success');
  };

  const deleteProduct = (id: string) => {
    const prod = products.find((p) => p.id === id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast('Product Removed', `${prod?.name || 'Product'} removed from catalog.`, 'info');
  };

  const resetDefaultProducts = () => {
    setProducts(INITIAL_PERFUMES);
    showToast('Catalog Restored', `Original ${brandConfig.brandName} collection restored.`, 'info');
  };

  // Brand & Identity handlers
  const updateBrandConfig = (updates: Partial<BrandConfig>) => {
    setBrandConfig((prev) => ({
      ...prev,
      ...updates
    }));
    showToast('Branding Updated', 'Your logo, brand name, and storefront identity have been updated.', 'success');
  };

  const resetBrandConfig = () => {
    setBrandConfig(DEFAULT_BRAND_CONFIG);
    showToast('Branding Reset', 'Restored default Dal Al Areej branding.', 'info');
  };

  return (
    <StoreContext.Provider
      value={{
        activeView,
        setActiveView,
        selectedProductId,
        openProductDetail,
        selectedOrder,
        setSelectedOrder,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        isSearchModalOpen,
        setIsSearchModalOpen,
        isCheckoutModalOpen,
        setIsCheckoutModalOpen,
        isAuthModalOpen,
        setIsAuthModalOpen,
        quickviewProduct,
        setQuickviewProduct,
        activeCategoryFilter,
        setActiveCategoryFilter,
        activeGenderFilter,
        setActiveGenderFilter,
        activeNoteFilter,
        setActiveNoteFilter,
        navigateToCatalog,
        currentUser,
        loginUser,
        logoutUser,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        resetDefaultProducts,
        brandConfig,
        updateBrandConfig,
        resetBrandConfig,
        cart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartSubtotal,
        autoDiscountPercent,
        effectiveDiscountPercent,
        effectiveDiscountAmount,
        effectiveDiscountLabel,
        wishlist,
        toggleWishlist,
        isWishlisted,
        orders,
        placeOrder,
        updateOrderStatus,
        currency,
        setCurrency,
        formatPrice,
        convertPrice,
        getProductBasePrice,
        activePromo,
        applyPromoCode,
        removePromoCode,
        toasts,
        showToast,
        dismissToast
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
