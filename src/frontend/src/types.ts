export type Role = "customer" | "provider" | "admin";

export type ServiceType =
  | "Standard Cleaning"
  | "Deep Cleaning"
  | "Move-In Cleaning"
  | "Move-Out Cleaning"
  | "Post-Party Cleanup"
  | "Kitchen Cleaning"
  | "Bathroom Cleaning";

export type HomeSize = "Studio" | "1BHK" | "2BHK" | "3BHK" | "4BHK+";

export type BookingStatus =
  | "pending"
  | "provider_assigned"
  | "on_the_way"
  | "arrived"
  | "cleaning_started"
  | "completed"
  | "cancelled";

export interface AddOn {
  id: string;
  name: string;
  price: number;
}

export interface Provider {
  id: string;
  name: string;
  rating: number;
  totalReviews: number;
  specializations: ServiceType[];
  isOnline: boolean;
  isApproved: boolean;
  totalEarnings: number;
  todayEarnings: number;
  weekEarnings: number;
  jobsCompleted: number;
}

export interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  providerId?: string;
  providerName?: string;
  serviceType: ServiceType;
  homeSize: HomeSize;
  addOns: string[];
  scheduledAt: string;
  status: BookingStatus;
  totalPrice: number;
  address: string;
  review?: { rating: number; comment: string; tip: number };
  createdAt: string;
}

export interface PricingConfig {
  serviceType: ServiceType;
  homeSize: HomeSize;
  price: number;
}
