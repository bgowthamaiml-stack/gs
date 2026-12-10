import React, { useState } from 'react';
import { Users, MapPin, PlusCircle, ShieldAlert } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEMO_VILLAGES, DEMO_SERVICES } from '../data/mockData';

export const CoordinatorDashboard: React.FC = () => {
  const { bookings, createBooking } = useApp();
  const [assistedName, setAssistedName] = useState('');
  const [villageId, setVillageId] = useState('v1');
  const [serviceId, setServiceId] = useState('s1');
  const [createdMsg, setCreatedMsg] = useState('');

  const handleAssistBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const v = DEMO_VILLAGES.find((x) => x.id === villageId) || DEMO_VILLAGES[0];
    const s = DEMO_SERVICES.find((x) => x.id === serviceId) || DEMO_SERVICES[0];
    createBooking({
      customerId: `assisted-${Date.now()}`,
      customerName: `${assistedName} (Assisted)`,
      serviceId: s.id,
      serviceName: s.name,
      villageId: v.id,
      villageName: v.name,
      address: `${v.name} — Assisted via Village Coordinator`,
      scheduledDate: '2026-12-11',
      scheduledSlot: '10:00 AM - 11:00 AM',
      priceBreakdown: {
        serviceCharge: s.basePrice,
        travelCharge: 20,
        platformFee: 15,
        taxes: 0,
        discount: 0,
        total: s.basePrice + 35,
      },
      paymentMethod: 'Cash',
    });
    setAssistedName('');
    setCreatedMsg(`Assisted booking created for ${v.name}.`);
  };

  return (
    <div className="max-w-5xl mx-auto px-3 py-4 space-y-5 pb-20">
      <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm">
        <h2 className="font-bold text-lg text-stone-900">Village Coordinator Dashboard</h2>
        <p className="text-xs text-stone-500">
          Assigned Cluster: Cluster 1 (5 Villages) • Privacy-protected aggregated view
        </p>
      </div>

      {/* Aggregated Village Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white rounded-2xl border border-stone-200 p-3.5 shadow-sm">
          <p className="text-xs text-stone-500">Assigned Villages</p>
          <p className="text-xl font-extrabold text-stone-900 mt-1">{DEMO_VILLAGES.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-stone-200 p-3.5 shadow-sm">
          <p className="text-xs text-stone-500">Total Requests</p>
          <p className="text-xl font-extrabold text-emerald-700 mt-1">{bookings.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-stone-200 p-3.5 shadow-sm">
          <p className="text-xs text-stone-500">Unresolved</p>
          <p className="text-xl font-extrabold text-amber-600 mt-1">
            {bookings.filter((b) => b.status === 'Pending' || b.status === 'Searching').length}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-stone-200 p-3.5 shadow-sm">
          <p className="text-xs text-stone-500">Service Shortage</p>
          <p className="text-xs font-bold text-red-600 mt-1.5">Venkatagiri (1 Pro)</p>
        </div>
      </div>

      {/* Assist Non-Smartphone Customer */}
      <section className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm space-y-3">
        <h3 className="font-bold text-sm text-stone-900 flex items-center gap-2">
          <PlusCircle className="w-4 h-4 text-emerald-700" />
          Assist Customer Without Smartphone
        </h3>
        <form onSubmit={handleAssistBooking} className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <input
            type="text"
            value={assistedName}
            onChange={(e) => setAssistedName(e.target.value)}
            placeholder="Customer Name"
            className="px-3 py-2 rounded-xl border border-stone-300 text-xs"
            required
          />
          <select
            value={villageId}
            onChange={(e) => setVillageId(e.target.value)}
            className="px-3 py-2 rounded-xl border border-stone-300 text-xs bg-white"
          >
            {DEMO_VILLAGES.map((v) => (
              <option key={v.id} value={v.id}>{v.name}</option>
            ))}
          </select>
          <select
            value={serviceId}
            onChange={(e) => setServiceId(e.target.value)}
            className="px-3 py-2 rounded-xl border border-stone-300 text-xs bg-white"
          >
            {DEMO_SERVICES.map((s) => (
              <option key={s.id} value={s.id}>{s.name} (₹{s.basePrice})</option>
            ))}
          </select>
          <button
            type="submit"
            className="sm:col-span-3 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-semibold"
          >
            Create Assisted Request
          </button>
        </form>
        {createdMsg && <p className="text-xs text-emerald-700 font-semibold">{createdMsg}</p>}
      </section>

      {/* Village Overview */}
      <section className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm space-y-2.5">
        <h3 className="font-bold text-sm text-stone-900 flex items-center gap-2">
          <MapPin className="w-4 h-4 text-emerald-700" />
          Village-Level Service Coverage
        </h3>
        <div className="divide-y divide-stone-100">
          {DEMO_VILLAGES.map((v) => (
            <div key={v.id} className="py-2.5 flex items-center justify-between text-xs">
              <div>
                <p className="font-semibold text-stone-900">{v.name} ({v.pinCode})</p>
                <p className="text-stone-500">Population: {v.population}</p>
              </div>
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                <Users className="w-3.5 h-3.5" /> {v.activePros} Pros
              </span>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-stone-500 flex items-center gap-1 pt-1">
          <ShieldAlert className="w-3.5 h-3.5" />
          Private customer phone numbers and exact home addresses are hidden from coordinator view.
        </p>
      </section>
    </div>
  );
};
