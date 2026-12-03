export type Locale = "en" | "te" | "hi";

export const SUPPORTED_LOCALES: Locale[] = ["en", "te", "hi"];

export function isValidLocale(val: string): val is Locale {
  return val === "en" || val === "te" || val === "hi";
}

export interface BusinessInfo {
  name: string;
  shortName: string;
  formerName: string;
  establishedYear: number;
  renamedYear: number;
  tagline: string;
  city: string;
  state: string;
  country: string;
  workingHours: string;
  openHour24: number;
  openMinute: number;
  closeHour24: number;
  closeMinute: number;
  email: string;
  phones: {
    primary: string;
    secondary: string;
    whatsappPrimary: string;
    whatsappSecondary: string;
  };
  /**
   * Optional owner-supplied fields.
   * Keep as `null` until real data is ready — the UI hides them automatically
   * so no placeholder text ever appears to customers.
   */
  address: string | null;
  gstNumber: string | null;
  googleMapEmbedUrl: string | null;
  tvsCertificateImage: string | null;
  logoUrl: string | null;
}

export const BUSINESS_INFO: BusinessInfo = {
  name: "Durgamalleswara Enterprises",
  shortName: "DME",
  formerName: "Sri Venkatakanaka Durga Iron & Hardware",
  establishedYear: 1970,
  renamedYear: 2017,
  tagline: "Authorised Stockist. Trusted Since 1970.",
  city: "Vijayawada",
  state: "Andhra Pradesh",
  country: "India",
  workingHours: "9:30 AM to 8:00 PM",
  openHour24: 9,
  openMinute: 30,
  closeHour24: 20,
  closeMinute: 0,
  email: "durgamalleswarae2017@gmail.com",
  phones: {
    primary: "9291566978",
    secondary: "9928861999",
    whatsappPrimary: "919291566978",
    whatsappSecondary: "919928861999"
  },
  address: null,
  gstNumber: null,
  googleMapEmbedUrl: null,
  tvsCertificateImage: null,
  logoUrl: null
};
