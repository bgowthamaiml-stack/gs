import React from 'react';
import {
  Power,
  IndianRupee,
  MapPin,
  Navigation,
  CheckCircle2,
  XCircle,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { BookingStatus } from '../types';

export const ProfessionalDashboard: React.FC = () => {
  const { bookings, updateBookingStatus, proAvailable, toggleProAvailability } = useApp();

  const completedJobs = bookings.filter((b) => b.status === 'Completed');
  const totalEarnings = completedJobs.reduce(
    (sum, b) => sum + b.priceBreakdown.serviceCharge + b.priceBreakdown.travelCharge,
    0
  );

  const nextStatusMap: Partial<Record<BookingStatus, BookingStatus>> = {
    Accepted: 'Professional travelling',
    'Professional travelling': 'Arrived',
    Arrived: 'Work started',
    'Work started': 'Completed',
  };

  return (
    <div className="max-w-5xl mx-auto px-3 py-4 space-y-5 pb-20">
      {/* Header & Availability */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-bold text-lg text-stone-900 flex items-center gap-1.5">
            Ramesh Babu <ShieldCheck className="w-5 h-5 text-emerald-600" />
          </h2>
          <p className="text-xs text-stone-500">
            Cluster 1 (5 Villages) • ITI Electrician & Motor Technician
          </p>
        </div>
        <button
          onClick={toggleProAvailability}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
            proAvailable
              ? 'bg-emerald-700 text-white'
              : 'bg-stone-200 text-stone-700'
          }`}
        >
          <Power className="w-4 h-4" />
          {proAvailable ? 'Available for Jobs' : 'Unavailable (Paused)'}
        </button>
      </div>

      {/* Fair Earnings Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm">
          <p className="text-xs text-stone-500">Earnings (Zero Hidden Cuts)</p>
          <p className="text-xl font-extrabold text-emerald-700 mt-1 flex items-center">
            <IndianRupee className="w-4 h-4" />
            {totalEarnings}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm">
          <p className="text-xs text-stone-500">Completed Jobs</p>
          <p className="text-xl font-extrabold text-stone-900 mt-1">{completedJobs.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm col-span-2 sm:col-span-1">
          <p className="text-xs text-stone-500">Penalty-Free Policy</p>
          <p className="text-xs font-semibold text-emerald-800 mt-1">
            You are free to accept or reject any job without ranking penalties.
          </p>
        </div>
      </div>

      {/* Job Queue */}
      <section className="space-y-3">
        <h3 className="font-bold text-base text-stone-900">Job Requests & Active Appointments</h3>
        {bookings.map((bk) => {
          const nextStatus = nextStatusMap[bk.status];
          return (
            <div
              key={bk.id}
              className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-mono text-stone-500">{bk.id}</span>
                  <h4 className="font-bold text-sm text-stone-900">{bk.serviceName}</h4>
                  <p className="text-xs text-stone-600 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                    {bk.villageName} • {bk.scheduledDate} ({bk.scheduledSlot})
                  </p>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                  {bk.status}
                </span>
              </div>

              {/* Last-Mile Accessibility Instructions */}
              {(bk.accessibilityNote || bk.routeStatus) && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-2.5 text-xs text-amber-900 flex items-start gap-2">
                  <Navigation className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <strong>Route Status: {bk.routeStatus || 'Accessible'}</strong>
                    {bk.accessibilityNote && <p>{bk.accessibilityNote}</p>}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-100">
                <span className="text-xs text-stone-600">
                  Your Payout:{' '}
                  <strong className="text-emerald-700">
                    ₹{bk.priceBreakdown.serviceCharge + bk.priceBreakdown.travelCharge}
                  </strong>{' '}
                  (Service ₹{bk.priceBreakdown.serviceCharge} + Travel ₹{bk.priceBreakdown.travelCharge})
                </span>

                <div className="flex gap-2">
                  {(bk.status === 'Pending' || bk.status === 'Searching') && (
                    <>
                      <button
                        onClick={() => updateBookingStatus(bk.id, 'Accepted')}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-700 text-white text-xs font-semibold"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Accept
                      </button>
                      <button
                        onClick={() => updateBookingStatus(bk.id, 'Cancelled')}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-stone-200 text-stone-800 text-xs font-semibold"
                      >
                        <XCircle className="w-3.5 h-3.5" /> Reject
                      </button>
                    </>
                  )}
                  {nextStatus && (
                    <button
                      onClick={() => updateBookingStatus(bk.id, nextStatus)}
                      className="px-3.5 py-1.5 rounded-xl bg-emerald-700 text-white text-xs font-semibold"
                    >
                      Mark: {nextStatus}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
};
