import React, { useState } from 'react';
import { MapPin, Users, Navigation, AlertTriangle, CheckCircle2, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEMO_CLUSTERS, DEMO_VILLAGES } from '../data/mockData';
import type { RouteStatus } from '../types';

export const ClusterAndAccessView: React.FC = () => {
  const {
    groupBookings,
    joinGroupBooking,
    accessibilityReports,
    addAccessibilityReport,
  } = useApp();

  const [showReportForm, setShowReportForm] = useState(false);
  const [villageId, setVillageId] = useState('v1');
  const [landmark, setLandmark] = useState('');
  const [meetingPoint, setMeetingPoint] = useState('');
  const [routeStatus, setRouteStatus] = useState<RouteStatus>('Walking only');
  const [description, setDescription] = useState('');

  const handleAddReport = (e: React.FormEvent) => {
    e.preventDefault();
    const village = DEMO_VILLAGES.find((v) => v.id === villageId) || DEMO_VILLAGES[0];
    addAccessibilityReport({
      villageId: village.id,
      villageName: village.name,
      landmark,
      nearestMeetingPoint: meetingPoint || 'Main Village Junction',
      routeStatus,
      transportMode: routeStatus === 'Accessible' ? 'Vehicle' : 'Walking only',
      description,
      reportedBy: 'Community Member',
    });
    setLandmark('');
    setMeetingPoint('');
    setDescription('');
    setShowReportForm(false);
  };

  const statusBadgeColor = (status: RouteStatus) => {
    switch (status) {
      case 'Accessible':
        return 'bg-emerald-100 text-emerald-800';
      case 'Walking only':
        return 'bg-amber-100 text-amber-800';
      case 'Flooded':
      case 'Temporarily blocked':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-stone-200 text-stone-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Village Cluster System */}
      <section className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-stone-900 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-emerald-700" />
            Village Cluster System
          </h3>
          <span className="text-[11px] bg-emerald-50 text-emerald-800 px-2.5 py-0.5 rounded-full font-semibold">
            Shared Travel Optimization
          </span>
        </div>
        {DEMO_CLUSTERS.map((cluster) => (
          <div key={cluster.id} className="bg-stone-50 rounded-xl p-3 border border-stone-200 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-semibold text-sm text-stone-900">{cluster.name}</p>
              <span className="text-xs text-stone-600">
                {cluster.sharedProsCount} Shared Pros • {cluster.activeRequestsCount} Active Requests
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {cluster.villages.map((vid) => {
                const v = DEMO_VILLAGES.find((x) => x.id === vid);
                if (!v) return null;
                return (
                  <span
                    key={v.id}
                    className="text-xs bg-white border border-stone-200 px-2.5 py-1 rounded-lg text-stone-700"
                  >
                    {v.name} ({v.activePros} pros)
                  </span>
                );
              })}
            </div>
            <p className="text-[11px] text-stone-500">
              Note: Appointments are only combined with explicit consent of affected customers and professionals.
            </p>
          </div>
        ))}
      </section>

      {/* Group Bookings */}
      <section className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm space-y-3">
        <h3 className="font-bold text-stone-900 flex items-center gap-2">
          <Users className="w-4 h-4 text-emerald-700" />
          Group Bookings & Shared Services
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {groupBookings.map((gb) => (
            <div key={gb.id} className="border border-stone-200 rounded-xl p-3 space-y-2 bg-stone-50">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-sm text-stone-900">{gb.serviceName}</p>
                  <p className="text-xs text-stone-500">
                    {gb.villageName} • {gb.preferredDate}
                  </p>
                </div>
                <span className="text-xs font-bold text-emerald-700">
                  ₹{gb.individualEstimate}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-stone-600">
                <span>
                  Participants: <strong>{gb.participantsCount}/{gb.maxParticipants}</strong>
                </span>
                <span className="text-emerald-700 font-medium">
                  Est. travel savings: ₹{gb.estimatedTravelSavings}
                </span>
              </div>
              <button
                onClick={() => joinGroupBooking(gb.id)}
                disabled={gb.joinedByCurrentUser || gb.participantsCount >= gb.maxParticipants}
                className={`w-full py-2 rounded-lg text-xs font-semibold transition ${
                  gb.joinedByCurrentUser
                    ? 'bg-emerald-100 text-emerald-800 cursor-default'
                    : 'bg-emerald-700 hover:bg-emerald-800 text-white'
                }`}
              >
                {gb.joinedByCurrentUser ? 'Joined Group' : 'Join Group Booking'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Smart Last-Mile Accessibility System */}
      <section className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-stone-900 flex items-center gap-2">
            <Navigation className="w-4 h-4 text-emerald-700" />
            Smart Last-Mile Accessibility
          </h3>
          <button
            onClick={() => setShowReportForm(!showReportForm)}
            className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-700 text-white"
          >
            <Plus className="w-3.5 h-3.5" /> Report Path
          </button>
        </div>

        {showReportForm && (
          <form onSubmit={handleAddReport} className="bg-stone-50 border border-stone-200 rounded-xl p-3 space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <select
                value={villageId}
                onChange={(e) => setVillageId(e.target.value)}
                className="px-3 py-2 rounded-lg border border-stone-300 text-xs bg-white"
              >
                {DEMO_VILLAGES.map((v) => (
                  <option key={v.id} value={v.id}>{v.name}</option>
                ))}
              </select>
              <select
                value={routeStatus}
                onChange={(e) => setRouteStatus(e.target.value as RouteStatus)}
                className="px-3 py-2 rounded-lg border border-stone-300 text-xs bg-white"
              >
                <option value="Accessible">Accessible</option>
                <option value="Walking only">Walking only</option>
                <option value="Difficult access">Difficult access</option>
                <option value="Temporarily blocked">Temporarily blocked</option>
                <option value="Flooded">Flooded</option>
                <option value="Needs verification">Needs verification</option>
              </select>
            </div>
            <input
              type="text"
              value={landmark}
              onChange={(e) => setLandmark(e.target.value)}
              placeholder="Path / Landmark (e.g., Canal Bund Road)"
              className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs bg-white"
              required
            />
            <input
              type="text"
              value={meetingPoint}
              onChange={(e) => setMeetingPoint(e.target.value)}
              placeholder="Nearest Accessible Meeting Point"
              className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs bg-white"
            />
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe path condition (e.g., flooded, narrow footpath)"
              className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs bg-white"
              rows={2}
              required
            />
            <button type="submit" className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold">
              Submit Accessibility Report
            </button>
          </form>
        )}

        <div className="space-y-2.5">
          {accessibilityReports.map((rep) => (
            <div key={rep.id} className="border border-stone-200 rounded-xl p-3 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-sm text-stone-900">
                  {rep.villageName} — {rep.landmark}
                </p>
                <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-semibold ${statusBadgeColor(rep.routeStatus)}`}>
                  {rep.routeStatus}
                </span>
              </div>
              <p className="text-xs text-stone-600">{rep.description}</p>
              <div className="flex flex-wrap items-center justify-between text-[11px] text-stone-500 pt-1">
                <span>Meeting Point: <strong>{rep.nearestMeetingPoint}</strong></span>
                <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                  {rep.routeStatus === 'Needs verification' ? (
                    <AlertTriangle className="w-3 h-3 text-amber-600" />
                  ) : (
                    <CheckCircle2 className="w-3 h-3" />
                  )}
                  {rep.confirmedCount} confirmations • {rep.updatedAt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
