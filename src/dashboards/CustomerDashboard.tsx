import React, { useState } from 'react';
import {
  Search,
  MapPin,
  Star,
  PhoneCall,
  ShieldCheck,
  Clock,
  Home,
  Wrench,
  Scissors,
  Tractor,
  Truck,
  Sparkles,
  Hammer,
  Zap,
  Droplets,
  Car,
  GraduationCap,
  HeartHandshake,
  Stethoscope,
  Users,
  Tag,
  Store,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n/translations';
import {
  DEMO_VILLAGES,
  DEMO_PROFESSIONALS,
  DEMO_SHOPS,
} from '../data/mockData';
import type { ServiceCategoryId, ServiceItem } from '../types';
import { TeluguVoiceAssistant } from '../components/TeluguVoiceAssistant';
import { BookingModal } from '../components/BookingModal';
import { ClusterAndAccessView } from '../components/ClusterAndAccessView';

const CategoryIcon: React.FC<{ name: string }> = ({ name }) => {
  switch (name) {
    case 'Home':
      return <Home className="w-5 h-5" />;
    case 'Wrench':
      return <Wrench className="w-5 h-5" />;
    case 'Scissors':
      return <Scissors className="w-5 h-5" />;
    case 'Tractor':
      return <Tractor className="w-5 h-5" />;
    case 'Truck':
      return <Truck className="w-5 h-5" />;
    case 'Hammer':
      return <Hammer className="w-5 h-5" />;
    case 'Zap':
      return <Zap className="w-5 h-5" />;
    case 'Droplets':
      return <Droplets className="w-5 h-5" />;
    case 'Car':
      return <Car className="w-5 h-5" />;
    case 'GraduationCap':
      return <GraduationCap className="w-5 h-5" />;
    case 'HeartHandshake':
      return <HeartHandshake className="w-5 h-5" />;
    case 'Stethoscope':
      return <Stethoscope className="w-5 h-5" />;
    default:
      return <Sparkles className="w-5 h-5" />;
  }
};

export const CustomerDashboard: React.FC = () => {
  const {
    language,
    userName,
    selectedVillageId,
    setSelectedVillageId,
    bookings,
    groupBookings,
    joinGroupBooking,
    accessibilityReports,
    offlineDrafts,
    updateBookingStatus,
    categories,
    services,
    recentlyViewedIds,
    markServiceViewed,
  } = useApp();
  const t = translations[language];

  const [activeTab, setActiveTab] = useState<'explore' | 'clusters' | 'bookings'>('explore');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategoryId | 'all'>('all');
  const [bookingService, setBookingService] = useState<ServiceItem | null>(null);
  const [preselectedProId, setPreselectedProId] = useState<string | undefined>(undefined);
  const [showVoice, setShowVoice] = useState(false);

  const currentVillage =
    DEMO_VILLAGES.find((v) => v.id === selectedVillageId) || DEMO_VILLAGES[0];

  const openBooking = (svc: ServiceItem, proId?: string) => {
    markServiceViewed(svc.id);
    setPreselectedProId(proId);
    setBookingService(svc);
  };

  const filteredServices = services.filter((s) => {
    const matchesCat = selectedCategory === 'all' || s.categoryId === selectedCategory;
    const q = searchQuery.toLowerCase();
    const matchesQuery =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.nameTe.includes(q) ||
      currentVillage.name.toLowerCase().includes(q) ||
      currentVillage.pinCode.includes(q);
    return matchesCat && matchesQuery;
  });

  const popularServices = services.filter((s) => s.isPopular);
  const newServices = services.filter((s) => s.isNew);
  const agriServices = services.filter((s) => s.categoryId === 'agriculture');
  const recentlyViewed = recentlyViewedIds
    .map((id) => services.find((s) => s.id === id))
    .filter((s): s is ServiceItem => Boolean(s));

  const nearbyPros = DEMO_PROFESSIONALS.filter((p) =>
    p.servedVillages.includes(selectedVillageId)
  );
  const activeBookings = bookings.filter(
    (b) => b.status !== 'Completed' && b.status !== 'Cancelled'
  );

  return (
    <div className="max-w-6xl mx-auto px-3 py-4 space-y-6 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 text-white p-5 sm:p-7 shadow-xl">
        <div className="max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-emerald-200">
              Namaste, {userName} 👋
            </span>
            <div className="inline-flex items-center gap-1.5 bg-emerald-950/60 border border-emerald-700/70 px-3 py-1 rounded-full">
              <MapPin className="w-3.5 h-3.5 text-orange-400 shrink-0" />
              <select
                value={selectedVillageId}
                onChange={(e) => setSelectedVillageId(e.target.value)}
                className="text-xs font-bold text-white bg-transparent focus:outline-none cursor-pointer"
              >
                {DEMO_VILLAGES.map((v) => (
                  <option key={v.id} value={v.id} className="text-stone-900">
                    {language === 'te' ? v.nameTe : v.name} ({v.pinCode})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              Your Village. Your Services. Just One Tap Away.
            </h2>
            <p className="text-sm text-emerald-100/90">
              Find trusted local professionals for your everyday needs.
            </p>
          </div>

          {/* Search + Voice + CTA */}
          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 shadow-sm"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowVoice(!showVoice)}
                className="px-4 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold transition shrink-0"
              >
                🎙️ {language === 'te' ? 'తెలుగు వాయిస్' : 'Voice Search'}
              </button>
              <a
                href="#services-near-you"
                className="px-5 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-md transition shrink-0"
              >
                Explore <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {showVoice && (
        <TeluguVoiceAssistant
          onSelectService={(svc) => openBooking(svc)}
        />
      )}

      {/* Sub-navigation Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab('explore')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold shrink-0 transition ${
            activeTab === 'explore'
              ? 'bg-emerald-800 text-white shadow-sm'
              : 'bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-200'
          }`}
        >
          {t.services}
        </button>
        <button
          onClick={() => setActiveTab('clusters')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold shrink-0 transition ${
            activeTab === 'clusters'
              ? 'bg-emerald-800 text-white shadow-sm'
              : 'bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-200'
          }`}
        >
          {t.clusters} & {t.accessibility}
        </button>
        <button
          onClick={() => setActiveTab('bookings')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold shrink-0 transition ${
            activeTab === 'bookings'
              ? 'bg-emerald-800 text-white shadow-sm'
              : 'bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-200'
          }`}
        >
          {t.myBookings} ({bookings.length + offlineDrafts.length})
        </button>
      </div>

      {activeTab === 'explore' && (
        <div className="space-y-8">
          {/* 1. Active Bookings Strip (if any) */}
          {activeBookings.length > 0 && (
            <section className="space-y-2">
              <h3 className="font-bold text-sm text-stone-900 dark:text-stone-100">
                Your Active Bookings ({activeBookings.length})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeBookings.map((bk) => (
                  <div
                    key={bk.id}
                    className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-3.5 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-bold text-xs text-emerald-950 dark:text-emerald-200">
                        {bk.serviceName} • {bk.id}
                      </p>
                      <p className="text-[11px] text-emerald-800 dark:text-emerald-300">
                        {bk.scheduledDate} • {bk.professionalName || 'Assigning Pro'}
                      </p>
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-700 text-white shrink-0">
                      {bk.status}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 2. Popular Services */}
          <section className="space-y-2.5">
            <h3 className="font-bold text-base text-stone-900 dark:text-stone-100">
              Popular Services
            </h3>
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
              {popularServices.map((svc) => (
                <button
                  key={svc.id}
                  onClick={() => openBooking(svc)}
                  className="min-w-[200px] bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-3.5 text-left shadow-sm hover:border-emerald-500 transition shrink-0 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      ₹{svc.basePrice}
                    </span>
                    {svc.offerText && (
                      <span className="text-[10px] font-bold bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full">
                        {svc.offerText}
                      </span>
                    )}
                  </div>
                  <p className="font-bold text-sm text-stone-900 dark:text-stone-100 truncate">
                    {language === 'te' ? svc.nameTe : svc.name}
                  </p>
                  <p className="text-[11px] text-stone-500">{svc.estimatedDuration}</p>
                </button>
              ))}
            </div>
          </section>

          {/* 3. Explore All Categories */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-stone-900 dark:text-stone-100">
                Explore All Categories ({categories.length})
              </h3>
              {selectedCategory !== 'all' && (
                <button
                  onClick={() => setSelectedCategory('all')}
                  className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold"
                >
                  Show All
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() =>
                    setSelectedCategory(selectedCategory === cat.id ? 'all' : cat.id)
                  }
                  className={`p-3 rounded-2xl border text-left transition flex flex-col gap-2 ${
                    selectedCategory === cat.id
                      ? 'bg-emerald-800 text-white border-emerald-800 shadow-md'
                      : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 text-stone-800 dark:text-stone-200 hover:border-emerald-400'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                      selectedCategory === cat.id
                        ? 'bg-emerald-700 text-orange-300'
                        : 'bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400'
                    }`}
                  >
                    <CategoryIcon name={cat.icon} />
                  </div>
                  <p className="font-semibold text-xs leading-snug">
                    {language === 'te' ? cat.nameTe : cat.name}
                  </p>
                </button>
              ))}
            </div>
          </section>

          {/* Category Disclaimers */}
          {selectedCategory === 'education' && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900">
              <strong>Note:</strong> Education & Digital services provide independent local assistance and do not represent official government departments.
            </div>
          )}
          {selectedCategory === 'healthcare' && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900">
              <strong>Healthcare Discovery:</strong> GramSeva only connects customers with legitimate, qualified providers and clinics.
            </div>
          )}

          {/* 4. Services Available Near You */}
          <section id="services-near-you" className="space-y-2.5">
            <h3 className="font-bold text-base text-stone-900 dark:text-stone-100">
              Services Available Near You ({filteredServices.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredServices.map((svc) => (
                <div
                  key={svc.id}
                  className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-4 flex flex-col justify-between gap-3 shadow-sm hover:shadow-md transition"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-bold text-sm text-stone-900 dark:text-stone-100">
                        {language === 'te' ? svc.nameTe : svc.name}
                      </h4>
                      <span className="font-bold text-sm text-emerald-700 dark:text-emerald-400 shrink-0">
                        {svc.basePrice === 0 ? 'Free Discovery' : `₹${svc.basePrice}`}
                      </span>
                    </div>
                    <p className="text-xs text-stone-500 mt-1 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {svc.estimatedDuration}
                      {svc.isNew && (
                        <span className="ml-2 text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-semibold">
                          New
                        </span>
                      )}
                      {svc.requiresCertification && (
                        <span className="ml-1 text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-semibold">
                          Certified
                        </span>
                      )}
                    </p>
                  </div>
                  <button
                    onClick={() => openBooking(svc)}
                    className="w-full py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold transition"
                  >
                    {t.bookNow}
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Recently Viewed & Recently Added */}
          {recentlyViewed.length > 0 && (
            <section className="space-y-2.5">
              <h3 className="font-bold text-base text-stone-900 dark:text-stone-100">
                Recently Viewed Services
              </h3>
              <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                {recentlyViewed.map((svc) => (
                  <button
                    key={svc.id}
                    onClick={() => openBooking(svc)}
                    className="min-w-[180px] bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-3 text-left shrink-0"
                  >
                    <p className="font-semibold text-xs text-stone-900 dark:text-stone-100 truncate">
                      {language === 'te' ? svc.nameTe : svc.name}
                    </p>
                    <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400 mt-1">
                      ₹{svc.basePrice}
                    </p>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* 6. Verified & Best Rated Local Professionals */}
          <section className="space-y-2.5">
            <h3 className="font-bold text-base text-stone-900 dark:text-stone-100">
              {t.nearbyPros} & Best Rated
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {nearbyPros.map((pro) => (
                <div
                  key={pro.id}
                  className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-4 space-y-2.5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-bold text-sm text-stone-900 dark:text-stone-100 flex items-center gap-1.5">
                        {pro.name}
                        {pro.isVerified && (
                          <ShieldCheck className="w-4 h-4 text-emerald-600" />
                        )}
                      </h4>
                      <p className="text-xs text-stone-500">{pro.skills.join(' • ')}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-800 px-2 py-0.5 rounded-lg text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                      {pro.rating} ({pro.reviewCount})
                    </span>
                  </div>
                  {pro.matchReason && (
                    <p className="text-[11px] bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 px-2.5 py-1.5 rounded-lg">
                      <strong>Why recommended:</strong> {pro.matchReason}
                    </p>
                  )}
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs text-stone-600 dark:text-stone-400">
                      Visit from <strong>₹{pro.baseVisitFee}</strong>
                    </span>
                    <button
                      onClick={() => openBooking(services[0], pro.id)}
                      className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold"
                    >
                      {t.bookNow}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 7. Group Booking Opportunities & Agriculture */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <section className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-4 space-y-3 shadow-sm">
              <h3 className="font-bold text-sm text-stone-900 dark:text-stone-100 flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-700" />
                Group Booking Opportunities
              </h3>
              {groupBookings.map((gb) => (
                <div
                  key={gb.id}
                  className="bg-stone-50 dark:bg-stone-800/60 rounded-xl p-3 flex items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <p className="font-bold text-stone-900 dark:text-stone-100">
                      {gb.serviceName}
                    </p>
                    <p className="text-stone-500">
                      {gb.villageName} • {gb.participantsCount}/{gb.maxParticipants} joined • Save ₹
                      {gb.estimatedTravelSavings}
                    </p>
                  </div>
                  <button
                    onClick={() => joinGroupBooking(gb.id)}
                    disabled={gb.joinedByCurrentUser}
                    className={`px-3 py-1.5 rounded-lg font-semibold shrink-0 ${
                      gb.joinedByCurrentUser
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-orange-500 text-white'
                    }`}
                  >
                    {gb.joinedByCurrentUser ? 'Joined' : 'Join'}
                  </button>
                </div>
              ))}
            </section>

            <section className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-4 space-y-3 shadow-sm">
              <h3 className="font-bold text-sm text-stone-900 dark:text-stone-100 flex items-center gap-2">
                <Tractor className="w-4 h-4 text-emerald-700" />
                Agriculture & Farming Services
              </h3>
              {agriServices.slice(0, 3).map((svc) => (
                <div
                  key={svc.id}
                  className="bg-stone-50 dark:bg-stone-800/60 rounded-xl p-3 flex items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <p className="font-bold text-stone-900 dark:text-stone-100">
                      {language === 'te' ? svc.nameTe : svc.name}
                    </p>
                    <p className="text-stone-500">₹{svc.basePrice} • {svc.estimatedDuration}</p>
                  </div>
                  <button
                    onClick={() => openBooking(svc)}
                    className="px-3 py-1.5 rounded-lg bg-emerald-800 text-white font-semibold shrink-0"
                  >
                    Book
                  </button>
                </div>
              ))}
            </section>
          </div>

          {/* 8. Local Shop Offers, Village Updates & Special Offers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <section className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-4 space-y-2.5 shadow-sm">
              <h3 className="font-bold text-sm text-stone-900 dark:text-stone-100 flex items-center gap-1.5">
                <Store className="w-4 h-4 text-emerald-700" /> Local Shop Offers
              </h3>
              {DEMO_SHOPS.map((sh) => (
                <div key={sh.id} className="text-xs border-b border-stone-100 dark:border-stone-800 pb-2 last:border-0">
                  <p className="font-semibold text-stone-900 dark:text-stone-100">{sh.name}</p>
                  <p className="text-stone-500">{sh.category} • {sh.villageName}</p>
                </div>
              ))}
            </section>

            <section className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-4 space-y-2.5 shadow-sm">
              <h3 className="font-bold text-sm text-stone-900 dark:text-stone-100 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-600" /> Village Updates
              </h3>
              {accessibilityReports.slice(0, 2).map((rep) => (
                <div key={rep.id} className="text-xs border-b border-stone-100 dark:border-stone-800 pb-2 last:border-0">
                  <p className="font-semibold text-stone-900 dark:text-stone-100">
                    {rep.villageName}: {rep.routeStatus}
                  </p>
                  <p className="text-stone-500 truncate">{rep.landmark}</p>
                </div>
              ))}
            </section>

            <section className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-4 space-y-2.5 shadow-sm">
              <h3 className="font-bold text-sm text-stone-900 dark:text-stone-100 flex items-center gap-1.5">
                <Tag className="w-4 h-4 text-orange-500" /> Recently Added ({newServices.length})
              </h3>
              {newServices.slice(0, 2).map((svc) => (
                <div key={svc.id} className="text-xs flex items-center justify-between">
                  <span className="font-semibold text-stone-900 dark:text-stone-100 truncate">
                    {svc.name}
                  </span>
                  <button
                    onClick={() => openBooking(svc)}
                    className="text-emerald-700 dark:text-emerald-400 font-bold shrink-0 ml-2"
                  >
                    ₹{svc.basePrice}
                  </button>
                </div>
              ))}
            </section>
          </div>

          {/* Emergency & Offline Helpline */}
          <section className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <h3 className="font-bold text-sm text-amber-950 dark:text-amber-200 flex items-center gap-1.5">
                <PhoneCall className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                {t.emergency} & SMS / Missed-Call Booking
              </h3>
              <p className="text-xs text-amber-800 dark:text-amber-300">
                No internet? Give a missed call to <strong>1800-XXX-GRAM</strong> or SMS{' '}
                <code className="font-bold">BOOK &lt;SERVICE&gt; &lt;PINCODE&gt;</code>
              </p>
            </div>
            <span className="text-xs font-semibold bg-white dark:bg-stone-900 border border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-200 px-3 py-1.5 rounded-xl">
              24x7 Rural Helpline
            </span>
          </section>
        </div>
      )}

      {activeTab === 'clusters' && <ClusterAndAccessView />}

      {activeTab === 'bookings' && (
        <div className="space-y-4">
          {offlineDrafts.length > 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-2">
              <h3 className="font-bold text-sm text-amber-950">
                Offline Drafts ({offlineDrafts.length})
              </h3>
              {offlineDrafts.map((d) => (
                <div
                  key={d.id}
                  className="bg-white rounded-xl p-3 border border-amber-200 flex justify-between items-center text-xs"
                >
                  <div>
                    <p className="font-bold text-stone-900">{d.serviceName}</p>
                    <p className="text-stone-500">
                      {d.villageName} • {d.scheduledDate}
                    </p>
                  </div>
                  <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-semibold">
                    {t.syncPending}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="space-y-3">
            {bookings.map((bk) => (
              <div
                key={bk.id}
                className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-4 shadow-sm space-y-2.5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono text-stone-500">{bk.id}</span>
                    <h4 className="font-bold text-sm text-stone-900 dark:text-stone-100">
                      {bk.serviceName}
                    </h4>
                    <p className="text-xs text-stone-500">
                      {bk.villageName} • {bk.scheduledDate} ({bk.scheduledSlot})
                    </p>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                    {bk.status}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between text-xs text-stone-600 dark:text-stone-400 pt-1 border-t border-stone-100 dark:border-stone-800">
                  <span>
                    Pro: <strong>{bk.professionalName || 'Assigning...'}</strong>
                  </span>
                  <span>
                    Total: <strong>₹{bk.priceBreakdown.total}</strong> ({bk.paymentMethod})
                  </span>
                </div>
                {bk.status !== 'Completed' && bk.status !== 'Cancelled' && (
                  <div className="flex justify-end">
                    <button
                      onClick={() => updateBookingStatus(bk.id, 'Cancelled')}
                      className="text-xs text-red-600 font-semibold hover:underline"
                    >
                      Cancel Booking
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {bookingService && (
        <BookingModal
          service={bookingService}
          preselectedProId={preselectedProId}
          onClose={() => setBookingService(null)}
        />
      )}
    </div>
  );
};
