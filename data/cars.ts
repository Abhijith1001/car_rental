import { photos, unsplash } from "@/lib/unsplash";

export type CarType = "Sedan" | "SUV" | "Sports" | "Van";

export type Car = {
  id: number;
  make: string;
  model: string;
  type: CarType;
  /** Price per day in USD. */
  price: number;
  gearbox: "Automatic" | "Manual";
  fuel: "Petrol" | "Hybrid" | "Diesel";
  seats: number;
  doors: number;
  bags: number;
  power: string;
  rating: number;
  trips: number;
  image: string;
  description: string;
  features: string[];
};

export const cars: Car[] = [
  {
    id: 1,
    make: "Mercedes-Benz",
    model: "C 300 AMG Line",
    type: "Sedan",
    price: 89,
    gearbox: "Automatic",
    fuel: "Petrol",
    seats: 5,
    doors: 4,
    bags: 3,
    power: "255 hp",
    rating: 4.9,
    trips: 128,
    image: unsplash("photo-1748569748377-64e5be57b144"),
    description:
      "A refined executive sedan with AMG styling, a whisper-quiet cabin and the latest MBUX infotainment. Comfortable on long highway runs and easy to park in town.",
    features: ["Apple CarPlay & Android Auto", "Adaptive cruise control", "Heated front seats", "Keyless entry", "Reversing camera", "Dual-zone climate control"],
  },
  {
    id: 2,
    make: "Mercedes-AMG",
    model: "GT R",
    type: "Sports",
    price: 249,
    gearbox: "Automatic",
    fuel: "Petrol",
    seats: 2,
    doors: 2,
    bags: 1,
    power: "577 hp",
    rating: 5,
    trips: 46,
    image: unsplash("photo-1618843479313-40f8afb4b4d8"),
    description:
      "Hand-built twin-turbo V8, rear-wheel steering and a soundtrack to match. The GT R turns any weekend into an occasion, yet stays composed on everyday roads.",
    features: ["AMG Performance exhaust", "Launch control", "Carbon-ceramic brakes", "Burmester sound system", "Sport bucket seats", "Apple CarPlay"],
  },
  {
    id: 3,
    make: "Mercedes-Benz",
    model: "C 200",
    type: "Sedan",
    price: 79,
    gearbox: "Automatic",
    fuel: "Petrol",
    seats: 5,
    doors: 4,
    bags: 3,
    power: "201 hp",
    rating: 4.8,
    trips: 211,
    image: unsplash("photo-1551836989-b4622a17a792"),
    description:
      "Elegant, efficient and beautifully finished. The C 200 is our most popular choice for business trips, airport runs and relaxed weekends away.",
    features: ["Apple CarPlay & Android Auto", "Lane keeping assist", "Heated front seats", "Keyless start", "Parking sensors", "Ambient lighting"],
  },
  {
    id: 4,
    make: "Porsche",
    model: "Cayenne Coupé",
    type: "SUV",
    price: 199,
    gearbox: "Automatic",
    fuel: "Petrol",
    seats: 5,
    doors: 5,
    bags: 4,
    power: "348 hp",
    rating: 4.9,
    trips: 87,
    image: unsplash("photo-1699325974549-fd06639650aa"),
    description:
      "Sports-car handling with SUV space. Air suspension soaks up rough roads, while the sloping coupé roofline turns heads wherever you park.",
    features: ["Adaptive air suspension", "Panoramic glass roof", "Bose surround sound", "360° camera", "Heated & ventilated seats", "Power tailgate"],
  },
  {
    id: 5,
    make: "Toyota",
    model: "Camry Hybrid",
    type: "Sedan",
    price: 59,
    gearbox: "Automatic",
    fuel: "Hybrid",
    seats: 5,
    doors: 4,
    bags: 3,
    power: "208 hp",
    rating: 4.8,
    trips: 342,
    image: unsplash("photo-1621007947382-bb3c3994e3fb"),
    description:
      "Smooth, spacious and remarkably economical at over 50 mpg. A dependable all-rounder for city driving, family visits and long road trips.",
    features: ["Hybrid fuel economy (51 mpg)", "Apple CarPlay & Android Auto", "Adaptive cruise control", "Lane tracing assist", "Wireless charging", "Blind-spot monitor"],
  },
  {
    id: 6,
    make: "Porsche",
    model: "Cayenne Turbo",
    type: "SUV",
    price: 229,
    gearbox: "Automatic",
    fuel: "Petrol",
    seats: 5,
    doors: 5,
    bags: 4,
    power: "541 hp",
    rating: 4.9,
    trips: 64,
    image: unsplash("photo-1696315072523-1bd90867944b"),
    description:
      "A twin-turbo V8 SUV that seats five in comfort and sprints like a sports car. Effortless for mountain weekends with luggage for everyone.",
    features: ["Sport Chrono package", "Adaptive air suspension", "Burmester 3D sound", "Night vision assist", "Massage front seats", "Four-zone climate control"],
  },
  {
    id: 7,
    make: "Mercedes-Benz",
    model: "V-Class",
    type: "Van",
    price: 139,
    gearbox: "Automatic",
    fuel: "Diesel",
    seats: 7,
    doors: 5,
    bags: 6,
    power: "237 hp",
    rating: 4.8,
    trips: 95,
    image: unsplash("photo-1765461734605-34657fa04db2"),
    description:
      "Seven leather seats, sliding doors on both sides and room for everyone's bags. The comfortable way to move families, teams and airport groups.",
    features: ["7 leather seats", "Dual sliding doors", "Rear climate control", "Apple CarPlay", "Parking assist", "Child-seat ready (ISOFIX)"],
  },
  {
    id: 8,
    make: "Toyota",
    model: "GR Supra",
    type: "Sports",
    price: 149,
    gearbox: "Manual",
    fuel: "Petrol",
    seats: 2,
    doors: 2,
    bags: 1,
    power: "382 hp",
    rating: 4.9,
    trips: 73,
    image: unsplash("photo-1603811478698-0b1d6256f79a"),
    description:
      "A six-speed manual, a silky straight-six and perfectly balanced handling. The Supra is pure driving fun for back roads and coastal weekends.",
    features: ["6-speed manual gearbox", "Adaptive sport suspension", "JBL premium audio", "Head-up display", "Apple CarPlay", "Sport seats"],
  },
  {
    id: 9,
    make: "Mercedes-Maybach",
    model: "S 580",
    type: "Sedan",
    price: 399,
    gearbox: "Automatic",
    fuel: "Petrol",
    seats: 4,
    doors: 4,
    bags: 3,
    power: "496 hp",
    rating: 5,
    trips: 38,
    image: unsplash("photo-1739545884216-634937b0e664"),
    description:
      "The pinnacle of chauffeur-grade luxury: reclining rear seats, a near-silent V8 and craftsmanship in every detail. Perfect for weddings, VIP guests and special occasions.",
    features: ["Executive rear seats", "Massage & heated seats", "Burmester 4D sound", "Rear entertainment screens", "Champagne cooler", "Active ambient lighting"],
  },
];

export function carName(car: Car) {
  return `${car.make} ${car.model}`;
}

export function getCar(id: string | number): Car | undefined {
  const numeric = typeof id === "number" ? id : Number(id);
  if (!Number.isInteger(numeric)) return undefined;
  return cars.find((car) => car.id === numeric);
}

/** Filter tabs on the Vehicles page. */
export const vehicleGroups = [
  { slug: "all", label: "All cars", type: null },
  { slug: "sedan", label: "Sedans", type: "Sedan" },
  { slug: "suv", label: "SUVs", type: "SUV" },
  { slug: "sports", label: "Sports", type: "Sports" },
  { slug: "van", label: "Vans", type: "Van" },
] as const satisfies ReadonlyArray<{ slug: string; label: string; type: CarType | null }>;

export type VehicleGroupSlug = (typeof vehicleGroups)[number]["slug"];

/** Included with every rental (shown on the car page). */
export const included = [
  "Comprehensive insurance",
  "24/7 roadside assistance",
  "Unlimited mileage",
  "Free cancellation up to 24h before pick-up",
];

export const policies = [
  { title: "Driver requirements", text: "Aged 21 or over, with a full driving licence held for at least 2 years." },
  { title: "Security deposit", text: "A refundable deposit of $300 is held at pick-up ($1,000 for sports and luxury cars)." },
  { title: "Fuel policy", text: "Full to full: collect the car with a full tank and return it the same way." },
];

/** Optional extras on the booking panel. `per` says whether the price is charged per day or once. */
export const extras = [
  { id: "cover", label: "Zero-excess cover", note: "Reduce your liability to $0", price: 19, per: "day" },
  { id: "driver", label: "Additional driver", note: "Share the driving", price: 12, per: "day" },
  { id: "seat", label: "Child seat", note: "Infant, toddler or booster", price: 8, per: "day" },
  { id: "delivery", label: "Delivery & collection", note: "To your home, hotel or office", price: 49, per: "trip" },
] as const;

export type ExtraId = (typeof extras)[number]["id"];

/** Taxes and fees, as a share of the rental and extras. */
export const taxRate = 0.08;

/** Interior and detail photos shown after the car's own photo in the gallery. */
export const carGallery = [
  { src: photos.gallery1, alt: "Cockpit with leather steering wheel and digital dashboard" },
  { src: photos.gallery2, alt: "Interior with ambient lighting" },
  { src: photos.gallery3, alt: "Close-up of an LED headlight" },
];
