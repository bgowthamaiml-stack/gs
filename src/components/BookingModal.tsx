import React, { useState } from 'react';
import { X, MapPin, Calendar, IndianRupee, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEMO_VILLAGES, DEMO_PROFESSIONALS } from '../data/mockData';
import type { ServiceItem, RouteStatus } from '../types';
import { translations } from '../i18n/translations';

interface BookingModalProps {
  service: ServiceItem;
  preselectedProId?: string;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  service,
  preselectedProId,
  onClose,
}) => {
  const { selectedVillageId, userName, createBooking, language, isOffline } = useApp();
  const t = translations[language];

  const [villageId, setVillageId] = useState(selectedVillageId);
  const [address, setAddress] = useState('House 2-45, Near Temple Street');
  const [routeStatus, setRouteStatus] = useState<RouteStatus>('Accessible');
  const [accessibilityNote, setAccessibilityNote] = useState('');
  const [scheduledDate, setScheduledDate] = useState('2026-12-11');
  const [scheduledSlot, setScheduledSlot] = useState('10:00 AM - 11:00 AM');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Cash'>('UPI');
  const [confirmed, setConfirmed] = useState(false);

  const selectedVillage = DEMO_VILLAGES.find((v) => v.id === villageId) || DEMO_VILLAGES[0];
  const matchedPro =
    DEMO_PROFESSIONALS.find((p) => p.id === preselectedProId) ||
    DEMO_PROFESSIONALS.find((p) => p.servedVillages.includes(villageId));

  const serviceCharge = service.basePrice;
  const travelCharge = matchedPro ? matchedPro.perKmTravelFee * 2 : 25;
  const platformFee = 15;
  const taxes = 0;
  const total = serviceCharge + travelCharge + platformFee + taxes;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    createBooking({
      customerId: 'cust-1',
      customerName: userName,
      professionalId: matchedPro?.id,
      professionalName: matchedPro?.name,
      serviceId: service.id,
      serviceName: language === 'te' ? service.nameTe : service.name,
      villageId: selectedVillage.id,
      villageName: selectedVillage.name,
      address,
      accessibilityNote: accessibilityNote || undefined,
      routeStatus,
      scheduledDate,
      scheduledSlot,
      priceBreakdown: {
        serviceCharge,
        travelCharge,
        platformFee,
        taxes,
        discount: 0,
        total,
      },
      paymentMethod,
    });
    setConfirmed(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-stone-200 px-4 py-3 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-stone-900">
              {language === 'te' ? service.nameTe : service.name}
            </h3>
            <p className="text-xs text-stone-500">Est. Duration: {service.estimatedDuration}</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-stone-100">
            <X className="w-5 h-5 text-stone-600" />
          </button>
        </div>

        {confirmed ? (
          <div className="p-6 text-center space-y-4">
            <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
            <h4 className="text-lg font-bold text-stone-900">
              {isOffline ? 'Saved as Offline Draft!' : 'Booking Request Submitted!'}
            </h4>
            <p className="text-sm text-stone-600">
              {isOffline
                ? 'You are currently offline. Your request is safely stored and will sync automatically when internet returns.'
                : `Your request has been sent to ${matchedPro?.name || 'nearby professionals'} in ${selectedVillage.name}.`}
            </p>
            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-emerald-700 text-white font-semibold text-sm"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleConfirm} className="p-4 space-y-4">
            {isOffline && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                Offline Mode active: Booking will be queued locally without duplicates.
              </div>
            )}

            {/* Village & Address */}
            <div className="space-y-2.5">
              <label className="block text-xs font-semibold text-stone-700">
                <MapPin className="w-3.5 h-3.5 inline mr-1 text-emerald-700" />
                Village & Address
              </label>
              <select
                value={villageId}
                onChange={(e) => setVillageId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-sm bg-white"
              >
                {DEMO_VILLAGES.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name} ({v.pinCode}) — {v.district}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House No, Street, Landmark"
                className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-sm"
                required
              />
            </div>

            {/* Last-Mile Accessibility */}
            <div className="bg-stone-50 border border-stone-200 rounded-xl p-3 space-y-2">
              <label className="block text-xs font-semibold text-stone-700">
                Last-Mile Road / Path Accessibility
              </label>
              <select
                value={routeStatus}
                onChange={(e) => setRouteStatus(e.target.value as RouteStatus)}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs bg-white"
              >
                <option value="Accessible">Accessible (Bike / Auto / Van)</option>
                <option value="Walking only">Walking only (Narrow lane)</option>
                <option value="Difficult access">Difficult access (Unpaved / Muddy)</option>
                <option value="Temporarily blocked">Temporarily blocked</option>
                <option value="Flooded">Flooded</option>
                <option value="Needs verification">Needs verification</option>
              </select>
              <input
                type="text"
                value={accessibilityNote}
                onChange={(e) => setAccessibilityNote(e.target.value)}
                placeholder="Optional: Nearest meeting point or landmark instructions"
                className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs bg-white"
              />
            </div>

            {/* Date & Slot */}
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  <Calendar className="w-3.5 h-3.5 inline mr-1 text-emerald-700" />
                  Date
                </label>
                <input
                  type="date"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Time Slot</label>
                <select
                  value={scheduledSlot}
                  onChange={(e) => setScheduledSlot(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs bg-white"
                >
                  <option>08:00 AM - 09:00 AM</option>
                  <option>10:00 AM - 11:00 AM</option>
                  <option>02:00 PM - 03:00 PM</option>
                  <option>04:00 PM - 05:00 PM</option>
                </select>
              </div>
            </div>

            {/* Transparent Price Breakdown */}
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3 space-y-1.5 text-xs">
              <p className="font-bold text-emerald-950 flex items-center gap-1">
                <IndianRupee className="w-3.5 h-3.5" />
                {t.priceBreakdown}
              </p>
              <div className="flex justify-between text-stone-700">
                <span>{t.serviceCharge}</span>
                <span>₹{serviceCharge}</span>
              </div>
              <div className="flex justify-between text-stone-700">
                <span>{t.travelCharge} (Est.)</span>
                <span>₹{travelCharge}</span>
              </div>
              <div className="flex justify-between text-stone-700">
                <span>{t.platformFee}</span>
                <span>₹{platformFee}</span>
              </div>
              <div className="flex justify-between text-stone-700">
                <span>{t.taxes}</span>
                <span>₹{taxes}</span>
              </div>
              <div className="border-t border-emerald-200 pt-1.5 flex justify-between font-bold text-sm text-emerald-950">
                <span>{t.totalPayable}</span>
                <span>₹{total}</span>
              </div>
            </div>

            {/* Payment Method */}
            <div className="flex gap-2">
              {(['UPI', 'Cash'] as const).map((method) => (
                <button
                  type="button"
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  className={`flex-1 py-2.5 rounded-xl border text-xs font-semibold transition ${
                    paymentMethod === method
                      ? 'border-emerald-700 bg-emerald-50 text-emerald-900'
                      : 'border-stone-300 text-stone-600'
                  }`}
                >
                  {method === 'UPI' ? 'UPI (GPay / PhonePe)' : 'Cash on Completion'}
                </button>
              ))}
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm transition shadow-sm"
            >
              {t.confirmBooking} • ₹{total}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
