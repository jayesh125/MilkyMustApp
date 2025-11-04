// MilkyMustApp\types\auth.ts
export type UserProfile = {
  first_name?: string;
  last_name?: string;
  full_name?: string;
  address?: string;
  is_complete?: boolean;
};

export interface DistributorInfo {
  farm_name?: string;
  distributor_code?: string;
  qr_code?: string | null;
}

export interface DeliveryInfo {
  // Add fields if any
}

export interface User {
  id: string;
  phone: string;
  role: string; // 'DISTRIBUTOR' | 'CUSTOMER' | 'DELIVERY' etc.
  profile?: UserProfile;  // <-- use UserProfile here
  distributor_info?: DistributorInfo;
  delivery_info?: DeliveryInfo | null;
  is_profile_complete?: boolean;
}


export type AuthResponse = {
  access: string;
  refresh: string;
  user: User;
};
