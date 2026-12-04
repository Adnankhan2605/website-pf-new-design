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

  const displayName = currentUser?.name || 'Guest Collector';
  const displayEmail = currentUser?.email || 'Not signed in';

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
    loginUser(profileName.trim(), profileEmail.trim(), {
      id: currentUser?.id,
      picture: currentUser?.picture,
      google_id: currentUser?.google_id,
      authProvider: currentUser?.authProvider,
    });
    showToast('Profile Saved', 'Your account details and scent profile have been updated.', 'success');
  };

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'Delivered':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#2A0D18] bg-[#F3E8DC] border border-[#E5D7C8] px-2.5 py-1">
            <CheckCircle2 className="w-3 h-3 text-[#C59B56]" />
            <span>Delivered</span>
          </span>
        );
      case 'Shipped':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#2A0D18] bg-[#FAF3EB] border border-[#E5D7C8] px-2.5 py-1">
            <Truck className="w-3 h-3 text-[#C59B56]" />
            <span>In Transit</span>
          </span>
        );
      case 'Processing':
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#2A0D18] bg-[#C59B56] px-2.5 py-1">
            <Clock className="w-3 h-3 text-[#2A0D18]" />
            <span>Batch Packing</span>
          </span>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-[#FAF3EB] text-[#2A0D18]">
      {/* Account Hero Bar — Deep Burgundy Gradient */}
      <div className="bg-gradient-to-br from-[#4A1528] via-[#3B1020] to-[#2A0A15] text-[#FAF3EB] p-8 sm:p-10 border border-[#5A2237] mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          {currentUser?.picture && (
            <img
              src={currentUser.picture}
              alt={displayName}
              referrerPolicy="no-referrer"
              className="w-14 h-14 rounded-full border-2 border-[#C59B56] object-cover"
            />
          )}
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C59B56] font-bold">
              {brandConfig.brandName || 'DAL AL AREEJ'} · COLLECTOR ACCOUNT
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#FAF3EB] mt-1">
              Welcome, {displayName}
            </h1>
            <p className="text-xs text-[#E2D3C5] font-medium mt-1">
              {displayEmail} · Priority Free Shipping Enabled
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          <div className="bg-[#2A0A15] border border-[#5A2237] p-3 text-center min-w-[90px]">
            <span className="block font-serif text-xl text-[#C59B56] font-bold tabular-nums">{orders.length}</span>
            <span className="text-[10px] uppercase tracking-wider text-[#E2D3C5] font-semibold">Orders</span>
          </div>
          <div className="bg-[#2A0A15] border border-[#5A2237] p-3 text-center min-w-[90px]">
            <span className="block font-serif text-xl text-[#C59B56] font-bold tabular-nums">{wishlist.length}</span>
            <span className="text-[10px] uppercase tracking-wider text-[#E2D3C5] font-semibold">Wishlist</span>
          </div>
          <button
            onClick={handleSignOut}
            className="px-4 py-3 bg-[#C59B56] hover:bg-[#B08642] text-[#2A0D18] text-xs uppercase tracking-wider font-semibold transition-colors flex items-center gap-2 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Navigation Tabs */}
        <aside className="lg:col-span-3 bg-[#F3E8DC] border border-[#E5D7C8] p-2 space-y-1">
          <button
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-wider text-left transition-colors cursor-pointer ${
              activeTab === 'overview'
                ? 'bg-[#3B1020] text-[#FAF3EB] font-bold'
                : 'text-[#2A0D18] hover:bg-[#FAF3EB] font-medium'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Account Overview</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center justify-between px-4 py-3 text-xs uppercase tracking-wider text-left transition-colors cursor-pointer ${
              activeTab === 'orders'
                ? 'bg-[#3B1020] text-[#FAF3EB] font-bold'
                : 'text-[#2A0D18] hover:bg-[#FAF3EB] font-medium'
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
                ? 'bg-[#3B1020] text-[#FAF3EB] font-bold'
                : 'text-[#2A0D18] hover:bg-[#FAF3EB] font-medium'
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
                ? 'bg-[#3B1020] text-[#FAF3EB] font-bold'
                : 'text-[#2A0D18] hover:bg-[#FAF3EB] font-medium'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>Saved Addresses</span>
          </button>

          <button
            onClick={() => setActiveTab('details')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-wider text-left transition-colors cursor-pointer ${
              activeTab === 'details'
                ? 'bg-[#3B1020] text-[#FAF3EB] font-bold'
                : 'text-[#2A0D18] hover:bg-[#FAF3EB] font-medium'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Scent Profile</span>
          </button>

          <div className="pt-2 mt-2 border-t border-[#E5D7C8]">
            <button
              onClick={handleSignOut}
              className="w-full flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-wider text-left text-[#3B1020] hover:bg-[#3B1020] hover:text-[#FAF3EB] font-bold transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Tab Content */}
        <div className="lg:col-span-9 bg-[#F3E8DC] border border-[#E5D7C8] p-6 sm:p-8">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl text-[#3B1020]">
                    {brandConfig.brandName || 'Dal Al Areej'} Dashboard
                  </h3>
                  <p className="text-xs text-[#6B4C58] mt-1">
                    Track your orders, manage saved delivery addresses, and revisit wishlisted extraits.
                  </p>
                </div>
              </div>

              <div className="border border-[#E5D7C8] p-6 bg-[#FAF3EB]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#E5D7C8] gap-2">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#C59B56] font-bold">
                      Latest Order
                    </span>
                    <h4 className="font-serif text-lg text-[#2A0D18] mt-0.5">
                      Order #{orders[0]?.id}
                    </h4>
                  </div>
                  <div>{orders[0] && getStatusBadge(orders[0].status)}</div>
                </div>

                {orders[0] && (
                  <div className="mt-4 space-y-3">
                    <div className="flex items-center justify-between text-xs text-[#6B4C58]">
                      <span>Placed: {orders[0].date}</span>
                      <span className="font-mono text-[#2A0D18] font-bold">{formatPrice(orders[0].total)}</span>
                    </div>
                    <p className="text-xs text-[#6B4C58]">
                      AWB / Tracking: <span className="font-mono text-[#2A0D18] font-semibold">{orders[0].trackingNumber}</span>
                    </p>
                    <button
                      onClick={() => setActiveTab('orders')}
                      className="text-xs uppercase tracking-wider text-[#3B1020] hover:underline font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>View Order Details</span>
                      <ChevronRight className="w-3.5 h-3.5 text-[#C59B56]" />
                    </button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E5D7C8]">
                <div className="p-4 bg-[#FAF3EB] border border-[#E5D7C8]">
                  <h5 className="font-serif text-sm font-bold text-[#3B1020]">
                    Code EM510 Active
                  </h5>
                  <p className="text-[11px] text-[#6B4C58] mt-1 leading-relaxed">
                    Enjoy 10% off anytime or 15% off with EM515 on collector orders.
                  </p>
                </div>
                <div className="p-4 bg-[#FAF3EB] border border-[#E5D7C8]">
                  <h5 className="font-serif text-sm font-bold text-[#3B1020]">
                    Pan-India Express
                  </h5>
                  <p className="text-[11px] text-[#6B4C58] mt-1 leading-relaxed">
                    Complimentary courier delivery on all orders ₹999 and above.
                  </p>
                </div>
                <div className="p-4 bg-[#FAF3EB] border border-[#E5D7C8]">
                  <h5 className="font-serif text-sm font-bold text-[#3B1020]">
                    2ml Try-First Guarantee
                  </h5>
                  <p className="text-[11px] text-[#6B4C58] mt-1 leading-relaxed">
                    Test the complimentary sample vials before opening your sealed bottle.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-6">
              <div className="border-b border-[#E5D7C8] pb-4">
                <h3 className="font-serif text-2xl text-[#3B1020]">Order History &amp; Invoices</h3>
                <p className="text-xs text-[#6B4C58] mt-0.5">
                  Track your parcels and view printable {brandConfig.brandName || 'Dal Al Areej'} tax invoices.
                </p>
              </div>

              <div className="space-y-6">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="border border-[#E5D7C8] p-6 bg-[#FAF3EB] transition-all hover:border-[#C59B56]"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#E5D7C8] gap-4">
                      <div>
                        <div className="flex items-center gap-3">
                          <h4 className="font-serif text-lg font-bold text-[#2A0D18]">
                            #{order.id}
                          </h4>
                          {getStatusBadge(order.status)}
                        </div>
                        <p className="text-xs text-[#6B4C58] mt-1">
                          Placed on {order.date} · {order.deliveryMethod === 'express' ? 'Air Express' : 'Standard Courier'}
                        </p>
                      </div>

                      <div className="text-right flex items-center gap-3">
                        <span className="font-serif text-lg font-bold text-[#2A0D18] tabular-nums">
                          {formatPrice(order.total)}
                        </span>
                        <button
                          onClick={() => {
                            setSelectedOrder(order);
                            setActiveView('order-confirmation');
                          }}
                          className="px-3 py-1.5 bg-[#3B1020] hover:bg-[#2A0A15] text-[#FAF3EB] text-xs uppercase tracking-wider font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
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
                            <span className="font-bold text-[#2A0D18]">{item.product.name}</span>
                            <span className="text-[#6B4C58] ml-2">({item.selectedVolume} × {item.quantity})</span>
                            {item.complimentarySamples.length > 0 && (
                              <span className="text-[10px] text-[#C59B56] font-semibold block">
                                Free 2ml vials: {item.complimentarySamples.join(', ')}
                              </span>
                            )}
                          </div>
                          <span className="tabular-nums font-mono text-[#2A0D18] font-semibold">
                            {formatPrice(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#E5D7C8] flex flex-col sm:flex-row sm:items-center justify-between text-xs text-[#6B4C58] gap-2">
                      <div className="flex items-center gap-2">
                        <Truck className="w-3.5 h-3.5 text-[#C59B56]" />
                        <span>AWB: <strong className="text-[#2A0D18] font-mono">{order.trackingNumber}</strong></span>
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
                <h3 className="font-serif text-2xl text-[#3B1020]">Saved Wishlist</h3>
                <p className="text-xs text-[#6B4C58] mt-0.5">
                  Your shortlisted {brandConfig.brandName || 'Dal Al Areej'} sprays, solid balms, and elixirs.
                </p>
              </div>

              {wishlistedProducts.length === 0 ? (
                <div className="py-16 text-center border border-dashed border-[#E5D7C8] bg-[#FAF3EB] p-8">
                  <Heart className="w-8 h-8 text-[#C59B56] mx-auto mb-2" />
                  <p className="text-sm font-serif text-[#2A0D18]">Your wishlist is empty</p>
                  <p className="text-xs text-[#6B4C58] mt-1">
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
                <h3 className="font-serif text-2xl text-[#3B1020]">Saved Delivery Addresses</h3>
                <p className="text-xs text-[#6B4C58] mt-0.5">
                  Default Indian shipping addresses for faster one-tap checkout.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 border-2 border-[#C59B56] bg-[#FAF3EB]">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-[#C59B56] block mb-2">
                    Default Home Address
                  </span>
                  <h4 className="font-serif text-base font-bold text-[#2A0D18]">
                    {displayName}
                  </h4>
                  <p className="text-xs text-[#6B4C58] mt-1 leading-relaxed">
                    100 Feet Road, Indiranagar, Flat 304<br />
                    Bengaluru, Karnataka 560038<br />
                    India<br />
                    Mobile: +91 98201 55412
                  </p>
                </div>

                <div className="p-5 border border-[#E5D7C8] bg-[#FAF3EB]">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-[#6B4C58] block mb-2">
                    Work Address
                  </span>
                  <h4 className="font-serif text-base font-bold text-[#2A0D18]">
                    {displayName} (BKC Studio)
                  </h4>
                  <p className="text-xs text-[#6B4C58] mt-1 leading-relaxed">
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
                <h3 className="font-serif text-2xl text-[#3B1020]">Account &amp; Scent Profile</h3>
                <p className="text-xs text-[#6B4C58] mt-0.5">
                  Customize your account profile and preferred scent family for future drops.
                </p>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
                <div>
                  <label className="block text-[#2A0D18] font-semibold mb-1">Full Name</label>
                  <input
                    type="text"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full p-2.5 bg-white border border-[#E5D7C8] focus:ring-1 focus:ring-[#C59B56] focus:border-[#C59B56] focus:outline-none text-[#2A0D18]"
                  />
                </div>
                <div>
                  <label className="block text-[#2A0D18] font-semibold mb-1">Email Address</label>
                  <input
                    type="email"
                    value={profileEmail}
                    onChange={(e) => setProfileEmail(e.target.value)}
                    className="w-full p-2.5 bg-white border border-[#E5D7C8] focus:ring-1 focus:ring-[#C59B56] focus:border-[#C59B56] focus:outline-none text-[#2A0D18]"
                  />
                </div>
                <div>
                  <label className="block text-[#2A0D18] font-semibold mb-1">Favorite Scent Profile</label>
                  <select
                    value={favoriteFamily}
                    onChange={(e) => setFavoriteFamily(e.target.value)}
                    className="w-full p-2.5 bg-white border border-[#E5D7C8] focus:ring-1 focus:ring-[#C59B56] focus:border-[#C59B56] focus:outline-none text-[#2A0D18]"
                  >
                    <option value="Smoky">Smoky &amp; Dark Oud (Aghori)</option>
                    <option value="Woody">Woody &amp; Fougère (Viking / Barbershop)</option>
                    <option value="Oriental">Amber &amp; Saffron (Constant / Nomad)</option>
                    <option value="Floral">Fresh Florals (Flora)</option>
                  </select>
                </div>

                <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5D7C8]">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#3B1020] hover:bg-[#2A0A15] text-[#FAF3EB] text-xs uppercase tracking-wider font-bold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Profile Changes</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="px-5 py-2.5 bg-[#FAF3EB] hover:bg-[#3B1020] border border-[#3B1020] text-[#2A0D18] hover:text-[#FAF3EB] text-xs uppercase tracking-wider font-bold inline-flex items-center gap-2 cursor-pointer transition-colors"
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
