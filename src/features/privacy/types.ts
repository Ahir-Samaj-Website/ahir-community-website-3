export type PrivacyField =
  | "phone"
  | "email"
  | "location"
  | "nativePlace"
  | "birthday"
  | "family";
export type PrivacySettings = Record<PrivacyField, boolean>;

export const defaultPrivacySettings: PrivacySettings = {
  phone: false,
  email: true,
  location: true,
  nativePlace: true,
  birthday: false,
  family: true,
};
