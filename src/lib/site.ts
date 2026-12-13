export const siteConfig = {
  name: "Gyors",
  legalName: "Cougars Facility Management LLP",
  tagline: "Reliable Help. Delivered Fast.",
  description:
    "Book trusted, verified professionals for cleaning, repairs, caregiving, and everyday home services on demand.",
  url: "https://gyorshelp.com",
  ogImage: "/og.png",
  email: "Support@GyorsHelp.com",
  grievanceEmail: "Support@GyorsHelp.com",
  grievanceOfficer: "Aijaz",
  phone: "+91 7900114164",
  address:
    "111A, Kailash IND, Estate B Wing BHD Godrej, Vikhroli Park Site, Vikhroli (W), Mumbai – 400079, India",
  deleteAccountUrl: "https://backend-311476989793.asia-south1.run.app/delete-account",
  social: {
    twitter: "https://twitter.com/gyors",
    instagram: "https://instagram.com/gyors",
    facebook: "https://facebook.com/gyors",
    linkedin: "https://linkedin.com/company/gyors",
    youtube: "https://youtube.com/@gyors",
  },
  apps: {
    ios: "https://apps.apple.com/app/gyors/id000000000",
    android: "https://play.google.com/store/apps/details?id=com.customer.gyors",
  },
} as const;

export type SiteConfig = typeof siteConfig;

export const navItems = [
  { label: "Services", href: "/#services" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Become a Partner", href: "/become-a-partner" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
