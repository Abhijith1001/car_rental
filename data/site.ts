export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/vehicles", label: "Vehicles" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const contact = {
  helpPhone: "+996 247-1680",
  address: "Oxford Ave. Cary, NC 27511",
  email: "nwiger@yahoo.com",
  phone: "+537 547-6401",
  openingHours: "Mon–Sun: 10am – 10pm",
};

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

/** Pick-up and return locations offered in the booking search. */
export const locations = [
  "Cary – Oxford Ave. office",
  "Raleigh-Durham Airport (RDU)",
  "Downtown Raleigh",
  "Durham",
  "Chapel Hill",
];

export const companyLinks = [
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
  { href: "/about#faq", label: "FAQ" },
  { href: "/contact#blog", label: "Travel tips" },
];

export const fleetLinks = [
  { href: "/vehicles?type=sedan", label: "Sedans" },
  { href: "/vehicles?type=suv", label: "SUVs" },
  { href: "/vehicles?type=sports", label: "Sports cars" },
  { href: "/vehicles?type=van", label: "Vans" },
  { href: "/vehicles", label: "All vehicles" },
];

export const socialLinks = [
  { href: "https://www.facebook.com/", label: "Facebook", icon: "facebook" },
  { href: "https://www.instagram.com/", label: "Instagram", icon: "instagram" },
  { href: "https://x.com/", label: "X", icon: "x" },
  { href: "https://www.youtube.com/", label: "YouTube", icon: "youtube" },
] as const;

export const storeLinks = {
  appStore: "https://www.apple.com/app-store/",
  googlePlay: "https://play.google.com/store",
};
