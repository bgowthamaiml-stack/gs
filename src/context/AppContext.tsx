import React, { createContext, useContext, useState, useEffect } from 'react';
import type {
  UserRole,
  Language,
  ThemeMode,
  Booking,
  BookingStatus,
  GroupBooking,
  PathAccessibilityReport,
  OfflineDraft,
  NotificationItem,
  Complaint,
  ServiceCategory,
  ServiceItem,
} from '../types';
import {
  DEMO_BOOKINGS,
  DEMO_GROUP_BOOKINGS,
  DEMO_ACCESSIBILITY_REPORTS,
  DEMO_COMPLAINTS,
  SERVICE_CATEGORIES,
  DEMO_SERVICES,
} from '../data/mockData';

interface AppState {
  isAuthenticated: boolean;
  userPhone: string;
  userName: string;
  role: UserRole;
  language: Language;
  theme: ThemeMode;
  selectedVillageId: string;
  isOffline: boolean;
  offlineDrafts: OfflineDraft[];
  bookings: Booking[];
  groupBookings: GroupBooking[];
  accessibilityReports: PathAccessibilityReport[];
  complaints: Complaint[];
  notifications: NotificationItem[];
  proAvailable: boolean;
  categories: ServiceCategory[];
  services: ServiceItem[];
  recentlyViewedIds: string[];
}

interface AppContextValue extends AppState {
  setRole: (role: UserRole) => void;
  setLanguage: (lang: Language) => void;
  toggleTheme: () => void;
  setSelectedVillageId: (id: string) => void;
  toggleOffline: () => void;
  loginWithOtp: (phone: string, name: string, role: UserRole) => void;
  logout: () => void;
  createBooking: (booking: Omit<Booking, 'id' | 'createdAt' | 'status' | 'paymentStatus'>) => void;
  updateBookingStatus: (bookingId: string, status: BookingStatus) => void;
  joinGroupBooking: (groupId: string) => void;
  addAccessibilityReport: (report: Omit<PathAccessibilityReport, 'id' | 'confirmedCount' | 'updatedAt'>) => void;
  toggleProAvailability: () => void;
  addComplaint: (complaint: Omit<Complaint, 'id' | 'ticketNumber' | 'status' | 'createdAt'>) => void;
  syncOfflineDrafts: () => void;
  markNotificationsRead: () => void;
  addService: (service: Omit<ServiceItem, 'id'>) => void;
  markServiceViewed: (serviceId: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const STORAGE_KEY = 'gramseva_app_state_v1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore storage errors
    }
    return {
      isAuthenticated: true, // Start in demo-ready state; user can sign out & test OTP anytime
      userPhone: '+91 98480 12345',
      userName: 'Sita Devi',
      role: 'customer',
      language: 'en',
      theme: 'light',
      selectedVillageId: 'v1',
      isOffline: false,
      offlineDrafts: [],
      bookings: DEMO_BOOKINGS,
      groupBookings: DEMO_GROUP_BOOKINGS,
      accessibilityReports: DEMO_ACCESSIBILITY_REPORTS,
      complaints: DEMO_COMPLAINTS,
      notifications: [
        {
          id: 'n1',
          title: 'Booking Accepted',
          message: 'Ramesh Babu accepted your Electrical Repairs request (BK-1001).',
          timestamp: '10 mins ago',
          read: false,
          type: 'booking',
        },
        {
          id: 'n2',
          title: 'Route Alert in Narsapur',
          message: 'Canal Bund Road marked as Flooded. Use Narsapur Bus Stop meeting point.',
          timestamp: '1 hr ago',
          read: false,
          type: 'alert',
        },
      ],
      proAvailable: true,
      categories: SERVICE_CATEGORIES,
      services: DEMO_SERVICES,
      recentlyViewedIds: ['s1', 's5', 's9'],
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const setRole = (role: UserRole) => setState((prev) => ({ ...prev, role }));
  const setLanguage = (language: Language) => setState((prev) => ({ ...prev, language }));
  const toggleTheme = () =>
    setState((prev) => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));
  const setSelectedVillageId = (selectedVillageId: string) =>
    setState((prev) => ({ ...prev, selectedVillageId }));

  const toggleOffline = () => {
    setState((prev) => ({ ...prev, isOffline: !prev.isOffline }));
  };

  const loginWithOtp = (phone: string, name: string, role: UserRole) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      userPhone: phone,
      userName: name || 'GramSeva User',
      role,
    }));
  };

  const logout = () => {
    setState((prev) => ({ ...prev, isAuthenticated: false }));
  };

  const createBooking = (
    bookingInput: Omit<Booking, 'id' | 'createdAt' | 'status' | 'paymentStatus'>
  ) => {
    if (state.isOffline) {
      const draft: OfflineDraft = {
        id: `DRAFT-${Date.now()}`,
        serviceName: bookingInput.serviceName,
        villageName: bookingInput.villageName,
        address: bookingInput.address,
        scheduledDate: bookingInput.scheduledDate,
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        offlineDrafts: [draft, ...prev.offlineDrafts],
        notifications: [
          {
            id: `n-${Date.now()}`,
            title: 'Saved Offline',
            message: `${bookingInput.serviceName} saved as offline draft. Will sync when online.`,
            timestamp: 'Just now',
            read: false,
            type: 'system',
          },
          ...prev.notifications,
        ],
      }));
      return;
    }

    const newBooking: Booking = {
      ...bookingInput,
      id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
      status: bookingInput.professionalId ? 'Pending' : 'Searching',
      paymentStatus: 'Pending',
      createdAt: new Date().toISOString(),
    };

    setState((prev) => ({
      ...prev,
      bookings: [newBooking, ...prev.bookings],
      notifications: [
        {
          id: `n-${Date.now()}`,
          title: 'Booking Created',
          message: `Request ${newBooking.id} for ${newBooking.serviceName} submitted.`,
          timestamp: 'Just now',
          read: false,
          type: 'booking',
        },
        ...prev.notifications,
      ],
    }));
  };

  const updateBookingStatus = (bookingId: string, status: BookingStatus) => {
    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.map((b) =>
        b.id === bookingId
          ? {
              ...b,
              status,
              paymentStatus: status === 'Completed' ? 'Paid' : b.paymentStatus,
            }
          : b
      ),
    }));
  };

  const joinGroupBooking = (groupId: string) => {
    setState((prev) => ({
      ...prev,
      groupBookings: prev.groupBookings.map((gb) =>
        gb.id === groupId && !gb.joinedByCurrentUser && gb.participantsCount < gb.maxParticipants
          ? {
              ...gb,
              participantsCount: gb.participantsCount + 1,
              joinedByCurrentUser: true,
            }
          : gb
      ),
    }));
  };

  const addAccessibilityReport = (
    reportInput: Omit<PathAccessibilityReport, 'id' | 'confirmedCount' | 'updatedAt'>
  ) => {
    const newReport: PathAccessibilityReport = {
      ...reportInput,
      id: `AR-${Date.now()}`,
      confirmedCount: 1,
      updatedAt: new Date().toISOString().split('T')[0],
    };
    setState((prev) => ({
      ...prev,
      accessibilityReports: [newReport, ...prev.accessibilityReports],
    }));
  };

  const toggleProAvailability = () => {
    setState((prev) => ({ ...prev, proAvailable: !prev.proAvailable }));
  };

  const addComplaint = (
    complaintInput: Omit<Complaint, 'id' | 'ticketNumber' | 'status' | 'createdAt'>
  ) => {
    const newComplaint: Complaint = {
      ...complaintInput,
      id: `CMP-${Date.now()}`,
      ticketNumber: `TKT-2026-${Math.floor(100 + Math.random() * 900)}`,
      status: 'Open',
      createdAt: new Date().toISOString().split('T')[0],
    };
    setState((prev) => ({
      ...prev,
      complaints: [newComplaint, ...prev.complaints],
    }));
  };

  const syncOfflineDrafts = () => {
    if (state.isOffline || state.offlineDrafts.length === 0) return;

    const syncedBookings: Booking[] = state.offlineDrafts.map((d, idx) => ({
      id: `BK-SYNC-${Math.floor(100 + idx + Math.random() * 800)}`,
      customerId: 'cust-1',
      customerName: state.userName,
      serviceId: 's1',
      serviceName: d.serviceName,
      villageId: state.selectedVillageId,
      villageName: d.villageName,
      address: d.address,
      scheduledDate: d.scheduledDate,
      scheduledSlot: '10:00 AM - 11:00 AM',
      status: 'Searching',
      priceBreakdown: {
        serviceCharge: 199,
        travelCharge: 20,
        platformFee: 15,
        taxes: 0,
        discount: 0,
        total: 234,
      },
      paymentMethod: 'Cash',
      paymentStatus: 'Pending',
      createdAt: d.createdAt,
      isOfflineSynced: true,
    }));

    setState((prev) => ({
      ...prev,
      bookings: [...syncedBookings, ...prev.bookings],
      offlineDrafts: [],
      notifications: [
        {
          id: `n-${Date.now()}`,
          title: 'Offline Drafts Synced',
          message: `${syncedBookings.length} offline request(s) safely synchronized without duplicates.`,
          timestamp: 'Just now',
          read: false,
          type: 'system',
        },
        ...prev.notifications,
      ],
    }));
  };

  const markNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const addService = (serviceInput: Omit<ServiceItem, 'id'>) => {
    const newService: ServiceItem = {
      ...serviceInput,
      id: `s-${Date.now()}`,
      isNew: true,
    };
    setState((prev) => ({
      ...prev,
      services: [newService, ...prev.services],
    }));
  };

  const markServiceViewed = (serviceId: string) => {
    setState((prev) => ({
      ...prev,
      recentlyViewedIds: [
        serviceId,
        ...prev.recentlyViewedIds.filter((id) => id !== serviceId),
      ].slice(0, 6),
    }));
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        setRole,
        setLanguage,
        toggleTheme,
        setSelectedVillageId,
        toggleOffline,
        loginWithOtp,
        logout,
        createBooking,
        updateBookingStatus,
        joinGroupBooking,
        addAccessibilityReport,
        toggleProAvailability,
        addComplaint,
        syncOfflineDrafts,
        markNotificationsRead,
        addService,
        markServiceViewed,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
