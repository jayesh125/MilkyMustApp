// MilkyMustApp\types\auth.ts
export type UserProfile = {
  is_complete: boolean;
  first_name?: string;
  last_name?: string;
  email?: string;
};

export type User = {
  id: number;
  phone: string;
  profile?: UserProfile;
};

export type AuthResponse = {
  access: string;
  refresh: string;
  user: User;
};
