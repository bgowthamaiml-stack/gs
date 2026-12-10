export type UserRole = 'customer' | 'professional' | 'coordinator' | 'shop' | 'admin';

export type Language = 'en' | 'te';

export type ThemeMode = 'light' | 'dark';

export type BookingStatus =
  | 'Pending'
  | 'Searching'
  | 'Accepted'
  | 'Professional travelling'
  | 'Arrived'
  | 'Work started'
  | 'Completed'
  | 'Cancelled'
  | 'Disputed'
  | 'Refund processing';

export type RouteStatus =
  | 'Accessible'
  | 'Walking only'
  | 'Difficult access'
  | 'Temporarily blocked'
  | 'Flooded'
  | 'Needs verification';

export interface Village {
  id: string;
  name: string;
  nameTe: string;
  district: string;
  state: string;
  pinCode: string;
  clusterId: string;
  population: number;
  activePros: number;
}

export interface VillageCluster {
  id: string;
  name: string;
  villages: string[]; // village IDs
  sharedProsCount: number;
  activeRequestsCount: number;
}

export type ServiceCategoryId =
  | 'home'
  | 'appliance'
  | 'personal'
  | 'agriculture'
  | 'logistics'
  | 'additional'
  | 'construction'
  | 'electrical'
  | 'water'
  | 'vehicle'
  | 'education'
  | 'household'
  | 'healthcare'
  | (string & {});

export interface ServiceCategory {
  id: ServiceCategoryId;
  name: string;
  nameTe: string;
  icon: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  categoryId: ServiceCategoryId;
  name: string;
  nameTe: string;
  basePrice: number;
  estimatedDuration: string;
  requiresCertification?: boolean;
  isPopular?: boolean;
  isNew?: boolean;
  offerText?: string;
}

export interface Professional {
  id: string;
  name: string;
  phone: string;
  villageId: string;
  servedVillages: string[];
  categories: ServiceCategoryId[];
  skills: string[];
  rating: number;
  reviewCount: number;
  completedJobs: number;
  baseVisitFee: number;
  perKmTravelFee: number;
  isVerified: boolean;
  isAvailable: boolean;
  certifications: string[];
  matchReason?: string;
}

export interface PriceBreakdown {
  serviceCharge: number;
  travelCharge: number;
  platformFee: number;
  taxes: number;
  discount: number;
  total: number;
}

export interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  professionalId?: string;
  professionalName?: string;
  serviceId: string;
  serviceName: string;
  villageId: string;
  villageName: string;
  address: string;
  accessibilityNote?: string;
  routeStatus?: RouteStatus;
  scheduledDate: string;
  scheduledSlot: string;
  status: BookingStatus;
  priceBreakdown: PriceBreakdown;
  paymentMethod: 'UPI' | 'Cash' | 'Card';
  paymentStatus: 'Pending' | 'Paid' | 'Refunded';
  isGroupBooking?: boolean;
  groupBookingId?: string;
  createdAt: string;
  isOfflineSynced?: boolean;
  rating?: number;
  review?: string;
}

export interface GroupBooking {
  id: string;
  serviceId: string;
  serviceName: string;
  villageId: string;
  villageName: string;
  preferredDate: string;
  participantsCount: number;
  maxParticipants: number;
  individualEstimate: number;
  estimatedTravelSavings: number;
  status: 'Open' | 'Confirmed' | 'Completed';
  joinedByCurrentUser?: boolean;
}

export interface PathAccessibilityReport {
  id: string;
  villageId: string;
  villageName: string;
  landmark: string;
  nearestMeetingPoint: string;
  routeStatus: RouteStatus;
  transportMode: 'Vehicle' | 'Bicycle' | 'Walking only';
  description: string;
  reportedBy: string;
  confirmedCount: number;
  updatedAt: string;
}

export interface ShopProfile {
  id: string;
  name: string;
  ownerName: string;
  villageId: string;
  villageName: string;
  category: string;
  rating: number;
  isVerified: boolean;
}

export interface ProductItem {
  id: string;
  shopId: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  inStock: boolean;
}

export interface Complaint {
  id: string;
  ticketNumber: string;
  bookingId: string;
  customerName: string;
  issueType: string;
  description: string;
  status: 'Open' | 'In Review' | 'Resolved';
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'booking' | 'system' | 'alert';
}

export interface OfflineDraft {
  id: string;
  serviceName: string;
  villageName: string;
  address: string;
  scheduledDate: string;
  createdAt: string;
}
