import React, { useState } from 'react';
import { BarChart3, ShieldCheck, AlertCircle, IndianRupee, PlusCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEMO_PROFESSIONALS, DEMO_VILLAGES } from '../data/mockData';

export const AdminDashboard: React.FC = () => {
  const { bookings, complaints, categories, addService } = useApp();
  const [platformFee, setPlatformFee] = useState(15);
  const [newName, setNewName] = useState('');
  const [newNameTe, setNewNameTe] = useState('');
  const [newCat, setNewCat] = useState(categories[0]?.id || 'home');
  const [newPrice, setNewPrice] = useState(250);
  const [addedMsg, setAddedMsg] = useState('');

  const handleAddService = (e: React.FormEvent) => {
    e.preventDefault();
    addService({
      categoryId: newCat,
      name: newName,
      nameTe: newNameTe || newName,
      basePrice: Number(newPrice),
      estimatedDuration: '1 hr',
    });
    setAddedMsg(`Added "${newName}" to marketplace.`);
    setNewName('');
    setNewNameTe('');
  };

  const totalRevenue = bookings.reduce((sum, b) => sum + b.priceBreakdown.platformFee, 0);
  const completedCount = bookings.filter((b) => b.status === 'Completed').length;

  return (
    <div className="max-w-6xl mx-auto px-3 py-4 space-y-5 pb-20">
      <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-bold text-lg text-stone-900 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-emerald-700" />
            Super Admin Analytics & Governance
          </h2>
          <p className="text-xs text-stone-500">
            Platform-wide monitoring, verification, fee configuration, and dispute resolution
          </p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm">
          <p className="text-xs text-stone-500">Active Villages</p>
          <p className="text-2xl font-extrabold text-stone-900 mt-1">{DEMO_VILLAGES.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm">
          <p className="text-xs text-stone-500">Verified Professionals</p>
          <p className="text-2xl font-extrabold text-emerald-700 mt-1">
            {DEMO_PROFESSIONALS.filter((p) => p.isVerified).length}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm">
          <p className="text-xs text-stone-500">Total / Completed Bookings</p>
          <p className="text-2xl font-extrabold text-stone-900 mt-1">
            {bookings.length} / {completedCount}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm">
          <p className="text-xs text-stone-500">Platform Fee Revenue</p>
          <p className="text-2xl font-extrabold text-emerald-700 mt-1 flex items-center">
            <IndianRupee className="w-5 h-5" />
            {totalRevenue}
          </p>
        </div>
      </div>

      {/* Fee Configuration */}
      <section className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-sm text-stone-900">Transparent Platform Fee</h3>
          <p className="text-xs text-stone-500">
            Flat per-booking fee shown upfront to customers and professionals
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold">₹</span>
          <input
            type="number"
            value={platformFee}
            onChange={(e) => setPlatformFee(Number(e.target.value))}
            className="w-20 px-3 py-1.5 rounded-lg border border-stone-300 text-sm font-bold"
          />
        </div>
      </section>

      {/* Dynamic Service Creator */}
      <section className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm space-y-3">
        <h3 className="font-bold text-sm text-stone-900 flex items-center gap-2">
          <PlusCircle className="w-4 h-4 text-emerald-700" />
          Add New Service to Catalogue (No Code Required)
        </h3>
        <form onSubmit={handleAddService} className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Service Name (English)"
            className="px-3 py-2 rounded-xl border border-stone-300 text-xs"
            required
          />
          <input
            type="text"
            value={newNameTe}
            onChange={(e) => setNewNameTe(e.target.value)}
            placeholder="Service Name (Telugu)"
            className="px-3 py-2 rounded-xl border border-stone-300 text-xs"
          />
          <select
            value={newCat}
            onChange={(e) => setNewCat(e.target.value)}
            className="px-3 py-2 rounded-xl border border-stone-300 text-xs bg-white"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <input
            type="number"
            value={newPrice}
            onChange={(e) => setNewPrice(Number(e.target.value))}
            placeholder="Base Price (₹)"
            className="px-3 py-2 rounded-xl border border-stone-300 text-xs"
            required
          />
          <button
            type="submit"
            className="sm:col-span-4 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-semibold"
          >
            Publish Service
          </button>
        </form>
        {addedMsg && <p className="text-xs text-emerald-700 font-semibold">{addedMsg}</p>}
      </section>

      {/* Complaints & Support Tickets */}
      <section className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm space-y-3">
        <h3 className="font-bold text-sm text-stone-900 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-amber-600" />
          Complaints & Dispute Tickets ({complaints.length})
        </h3>
        <div className="divide-y divide-stone-100">
          {complaints.map((c) => (
            <div key={c.id} className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div>
                <p className="font-bold text-stone-900">
                  {c.ticketNumber} • {c.issueType}
                </p>
                <p className="text-stone-600">{c.description}</p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold">
                {c.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Professional Verification */}
      <section className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm space-y-2.5">
        <h3 className="font-bold text-sm text-stone-900 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-700" />
          Registered Professionals
        </h3>
        <div className="divide-y divide-stone-100">
          {DEMO_PROFESSIONALS.map((p) => (
            <div key={p.id} className="py-2.5 flex items-center justify-between text-xs">
              <div>
                <p className="font-semibold text-stone-900">{p.name}</p>
                <p className="text-stone-500">{p.certifications.join(' • ')}</p>
              </div>
              <span className="text-emerald-700 font-semibold">Verified</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
