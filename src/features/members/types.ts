export type Member = {
  id: number;
  initials: string;
  name: string;
  role: string;
  location: string;
  nativePlace: string;
  family: string;
  phone?: string;
  email?: string;
  bio: string;
  color: string;
  verified: boolean;
  bloodGroup: string;
  interests: string[];
};
