import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { OrderStatus } from '../types';
import { ProductCard } from '../components/ProductCard';
import {
  Package,
  Heart,
  MapPin,
  User,
  ShieldCheck,
  Truck,
  CheckCircle2,
  Clock,
  Printer,
  ChevronRight,
  LogOut,
  Save
} from 'lucide-react';

export const AccountView: React.FC = () => {
  const {
    orders,
    wishlist,
    products,
    formatPrice,
    setSelectedOrder,
    setActiveView,
    currentUser,
    loginUser,
    logoutUser,
    brandConfig,
    showToast
  } = useStore();

  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'wishlist' | 'addresses' | 'details'>('overview');

  const displayName = currentUser?.name || 'Aarav Sharma';
  const displayEmail = currentUser?.email || 'aarav.sharma@example.in';

  const [profileName, setProfileName] = useState(displayName);
  const [profileEmail, setProfileEmail] = useState(displayEmail);
  const [favoriteFamily, setFavoriteFamily] = useState('Smoky');

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  const handleSignOut = () => {
    logoutUser();
    setActiveView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileName.trim() || !profileEmail.trim()) return;
    loginUser(profileName.trim(), profileEmail.trim());
    showToast('Profile Saved', 'Your account details and scent profile have been updated.', 'success');
  };

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'Delivered':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-800 bg-emerald-50 px-2.5 py-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            <span>Delivered</span>
          </span>
        );
      case 'Shipped':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-800 bg-blue-50 px-2.5 py-1">
            <Truck className="w-3 h-3 text-blue-600" />
            <span>In Transit</span>
          </span>
        );
      case 'Processing':
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-800 bg-amber-50 px-2.5 py-1">
            <Clock className="w-3 h-3 text-amber-600" />
            <span>Batch Packing</span>
          </span>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Account Hero Bar */}
      <div className="bg-[#111111] text-white p-8 sm:p-10 border-b border-[#C59B4E]/30 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#C59B4E] font-medium">
            {brandConfig.brandName || 'HOUSE OF EM5'} · COLLECTOR ACCOUNT
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-white mt-1">
            Welcome, {displayName}
          </h1>
          <p className="text-xs text-zinc-300 font-light mt-1">
            {displayEmail} · Priority Free Shipping Enabled
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          <div className="bg-[#18181B] border border-zinc-800 p-3 text-center min-w-[90px]">
            <span className="block font-serif text-xl text-[#E6C674] tabular-nums">{orders.length}</span>
            <span className="text-[10px] uppercase tracking-wider text-zinc-400">Orders</span>
          </div>
          <div className="bg-[#18181B] border border-zinc-800 p-3 text-center min-w-[90px]">
            <span className="block font-serif text-xl text-[#E6C674] tabular-nums">{wishlist.length}</span>
            <span className="text-[10px] uppercase tracking-wider text-zinc-400">Wishlist</span>
          </div>
          <button
            onClick={handleSignOut}
            className="px-4 py-3 bg-rose-950/70 hover:bg-rose-900 border border-rose-800 text-rose-200 text-xs uppercase tracking-wider font-semibold transition-colors flex items-center gap-2 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Navigation Tabs */}
        <aside className="lg:col-span-3 bg-white border border-zinc-200 p-2 space-y-1">
          <button
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-wider text-left transition-colors cursor-pointer ${
              activeTab === 'overview'
                ? 'bg-[#111111] text-[#E6C674] font-semibold'
                : 'text-zinc-600 hover:bg-zinc-50'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Account Overview</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center justify-between px-4 py-3 text-xs uppercase tracking-wider text-left transition-colors cursor-pointer ${
              activeTab === 'orders'
                ? 'bg-[#111111] text-[#E6C674] font-semibold'
                : 'text-zinc-600 hover:bg-zinc-50'
            }`}
          >
            <div className="flex items-center gap-3">
              <Package className="w-4 h-4" />
              <span>My Orders</span>
            </div>
            <span className="text-xs font-mono tabular-nums">{orders.length}</span>
          </button>

          <button
            onClick={() => setActiveTab('wishlist')}
            className={`w-full flex items-center justify-between px-4 py-3 text-xs uppercase tracking-wider text-left transition-colors cursor-pointer ${
              activeTab === 'wishlist'
                ? 'bg-[#111111] text-[#E6C674] font-semibold'
                : 'text-zinc-600 hover:bg-zinc-50'
            }`}
          >
            <div className="flex items-center gap-3">
              <Heart className="w-4 h-4" />
              <span>Saved Wishlist</span>
            </div>
            <span className="text-xs font-mono tabular-nums">{wishlist.length}</span>
          </button>

          <button
            onClick={() => setActiveTab('addresses')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-wider text-left transition-colors cursor-pointer ${
              activeTab === 'addresses'
                ? 'bg-[#111111] text-[#E6C674] font-semibold'
                : 'text-zinc-600 hover:bg-zinc-50'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>Saved Addresses</span>
          </button>

          <button
            onClick={() => setActiveTab('details')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-wider text-left transition-colors cursor-pointer ${
              activeTab === 'details'
                ? 'bg-[#111111] text-[#E6C674] font-semibold'
                : 'text-zinc-600 hover:bg-zinc-50'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Scent Profile</span>
          </button>

          <div className="pt-2 mt-2 border-t border-zinc-200">
            <button
              onClick={handleSignOut}
              className="w-full flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-wider text-left text-rose-700 hover:bg-rose-50 font-semibold transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Tab Content */}
        <div className="lg:col-span-9 bg-white border border-zinc-200 p-6 sm:p-8">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl text-zinc-900">
                    {brandConfig.brandName || 'House of EM5'} Dashboard
                  </h3>
                  <p className="text-xs text-zinc-500 font-light mt-1">
                    Track your orders, manage saved delivery addresses, and revisit wishlisted extraits.
                  </p>
                </div>
              </div>

              <div className="border border-zinc-200 p-6 bg-[#FAFAFA]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-zinc-200 gap-2">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#8F6A24] font-semibold">
                      Latest Order
                    </span>
                    <h4 className="font-serif text-lg text-zinc-900 mt-0.5">
                      Order #{orders[0]?.id}
                    </h4>
                  </div>
                  <div>{orders[0] && getStatusBadge(orders[0].status)}</div>
                </div>

                {orders[0] && (
                  <div className="mt-4 space-y-3">
                    <div className="flex items-center justify-between text-xs text-zinc-600">
                      <span>Placed: {orders[0].date}</span>
                      <span className="font-mono text-zinc-900 font-medium">{formatPrice(orders[0].total)}</span>
                    </div>
                    <p className="text-xs text-zinc-500">
                      AWB / Tracking: <span className="font-mono text-zinc-700">{orders[0].trackingNumber}</span>
                    </p>
                    <button
                      onClick={() => setActiveTab('orders')}
                      className="text-xs uppercase tracking-wider text-[#8F6A24] hover:underline font-medium inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>View Order Details</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-zinc-100">
                <div className="p-4 bg-zinc-50 border border-zinc-200">
                  <h5 className="font-serif text-sm font-semibold text-zinc-900">
                    Code EM510 Active
                  </h5>
                  <p className="text-[11px] text-zinc-500 mt-1 leading-relaxed">
                    Enjoy 10% off anytime or 15% off with EM515 on collector orders.
                  </p>
                </div>
                <div className="p-4 bg-zinc-50 border border-zinc-200">
                  <h5 className="font-serif text-sm font-semibold text-zinc-900">
                    Pan-India Express
                  </h5>
                  <p className="text-[11px] text-zinc-500 mt-1 leading-relaxed">
                    Complimentary courier delivery on all orders ₹999 and above.
                  </p>
                </div>
                <div className="p-4 bg-zinc-50 border border-zinc-200">
                  <h5 className="font-serif text-sm font-semibold text-zinc-900">
                    2ml Try-First Guarantee
                  </h5>
                  <p className="text-[11px] text-zinc-500 mt-1 leading-relaxed">
                    Test the complimentary sample vials before opening your sealed bottle.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-6">
              <div className="border-b border-zinc-200 pb-4">
                <h3 className="font-serif text-2xl text-zinc-900">Order History &amp; Invoices</h3>
                <p className="text-xs text-zinc-500 font-light mt-0.5">
                  Track your parcels and view printable {brandConfig.brandName || 'House of EM5'} tax invoices.
                </p>
              </div>

              <div className="space-y-6">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="border border-zinc-200 p-6 bg-[#FAFAFA] transition-all hover:border-[#C59B4E]/50"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-zinc-200 gap-4">
                      <div>
                        <div className="flex items-center gap-3">
                          <h4 className="font-serif text-lg font-semibold text-zinc-900">
                            #{order.id}
                          </h4>
                          {getStatusBadge(order.status)}
                        </div>
                        <p className="text-xs text-zinc-500 mt-1">
                          Placed on {order.date} · {order.deliveryMethod === 'express' ? 'Air Express' : 'Standard Courier'}
                        </p>
                      </div>

                      <div className="text-right flex items-center gap-3">
                        <span className="font-serif text-lg font-semibold text-zinc-900 tabular-nums">
                          {formatPrice(order.total)}
                        </span>
                        <button
                          onClick={() => {
                            setSelectedOrder(order);
                            setActiveView('order-confirmation');
                          }}
                          className="px-3 py-1.5 bg-[#111111] hover:bg-zinc-800 text-white text-xs uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>Invoice</span>
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 space-y-3">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center text-xs">
                          <div>
                            <span className="font-medium text-zinc-900">{item.product.name}</span>
                            <span className="text-zinc-500 ml-2">({item.selectedVolume} × {item.quantity})</span>
                            {item.complimentarySamples.length > 0 && (
                              <span className="text-[10px] text-[#8F6A24] block">
                                Free 2ml vials: {item.complimentarySamples.join(', ')}
                              </span>
                            )}
                          </div>
                          <span className="tabular-nums font-mono text-zinc-700">
                            {formatPrice(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 pt-3 border-t border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-zinc-500 gap-2">
                      <div className="flex items-center gap-2">
                        <Truck className="w-3.5 h-3.5 text-[#C59B4E]" />
                        <span>AWB: <strong className="text-zinc-800 font-mono">{order.trackingNumber}</strong></span>
                      </div>
                      <span>Destination: {order.customer.city}, {order.customer.country}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-2xl text-zinc-900">Saved Wishlist</h3>
                <p className="text-xs text-zinc-500 font-light mt-0.5">
                  Your shortlisted {brandConfig.brandName || 'House of EM5'} sprays, solid balms, and elixirs.
                </p>
              </div>

              {wishlistedProducts.length === 0 ? (
                <div className="py-16 text-center border border-dashed border-zinc-300 p-8">
                  <Heart className="w-8 h-8 text-zinc-300 mx-auto mb-2" />
                  <p className="text-sm font-serif text-zinc-700">Your wishlist is empty</p>
                  <p className="text-xs text-zinc-400 mt-1">
                    Tap the heart icon on any fragrance card to save it here.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {wishlistedProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'addresses' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-2xl text-zinc-900">Saved Delivery Addresses</h3>
                <p className="text-xs text-zinc-500 font-light mt-0.5">
                  Default Indian shipping addresses for faster one-tap checkout.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 border-2 border-[#C59B4E] bg-[#FAFAFA]">
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-[#8F6A24] block mb-2">
                    Default Home Address
                  </span>
                  <h4 className="font-serif text-base font-semibold text-zinc-900">
                    {displayName}
                  </h4>
                  <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                    100 Feet Road, Indiranagar, Flat 304<br />
                    Bengaluru, Karnataka 560038<br />
                    India<br />
                    Mobile: +91 98201 55412
                  </p>
                </div>

                <div className="p-5 border border-zinc-200 bg-white">
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-zinc-400 block mb-2">
                    Work Address
                  </span>
                  <h4 className="font-serif text-base font-semibold text-zinc-900">
                    {displayName} (BKC Studio)
                  </h4>
                  <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                    Tower B, Bandra Kurla Complex<br />
                    Mumbai, Maharashtra 400051<br />
                    India<br />
                    Mobile: +91 98201 55412
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'details' && (
            <div className="space-y-6 max-w-xl">
              <div>
                <h3 className="font-serif text-2xl text-zinc-900">Account &amp; Scent Profile</h3>
                <p className="text-xs text-zinc-500 font-light mt-0.5">
                  Customize your account profile and preferred scent family for future drops.
                </p>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
                <div>
                  <label className="block text-zinc-600 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full p-2.5 bg-zinc-50 border border-zinc-300"
                  />
                </div>
                <div>
                  <label className="block text-zinc-600 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={profileEmail}
                    onChange={(e) => setProfileEmail(e.target.value)}
                    className="w-full p-2.5 bg-zinc-50 border border-zinc-300"
                  />
                </div>
                <div>
                  <label className="block text-zinc-600 mb-1">Favorite Scent Profile</label>
                  <select
                    value={favoriteFamily}
                    onChange={(e) => setFavoriteFamily(e.target.value)}
                    className="w-full p-2.5 bg-zinc-50 border border-zinc-300"
                  >
                    <option value="Smoky">Smoky &amp; Dark Oud (Aghori)</option>
                    <option value="Woody">Woody &amp; Fougère (Viking / Barbershop)</option>
                    <option value="Oriental">Amber &amp; Saffron (Constant / Nomad)</option>
                    <option value="Floral">Fresh Florals (Flora)</option>
                  </select>
                </div>

                <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#111111] hover:bg-zinc-800 text-[#E6C674] text-xs uppercase tracking-wider font-semibold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Profile Changes</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="px-5 py-2.5 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs uppercase tracking-wider font-semibold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out of Account</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

