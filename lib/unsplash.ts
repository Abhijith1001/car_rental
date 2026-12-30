/**
 * Photography is served from Unsplash's image CDN. Every photo was picked from
 * Unsplash's free-licence results (Unsplash License: free for commercial use,
 * no permission or attribution required). Replace with your own fleet photos
 * when available: a local path such as "/images/cars/1.jpg" works everywhere too.
 */
const CDN = "https://images.unsplash.com/";

export function unsplash(photoId: string): string {
  return `${CDN}${photoId}?auto=format&fit=crop`;
}

export function isUnsplash(src: string): boolean {
  return src.startsWith(CDN);
}

/** Named photos used outside the car listings. */
export const photos = {
  hero: unsplash("photo-1617814065893-00757125efab"), // black Mercedes-AMG GT by the harbour at dusk
  cta: unsplash("photo-1532931899774-fbd4de0008fb"), // SUV above a sea of clouds at sunset
  heroCar: unsplash("photo-1740001574106-327a951ee247"), // black Mercedes-AMG GT in a dark garage
  homeInfo: unsplash("photo-1562877961-efcec8439f9d"), // hands on the steering wheel, open road
  aboutVideo: unsplash("photo-1610809589386-9ea41901eb54"), // car on a winding mountain road at sunset
  aboutMemories: unsplash("photo-1773063449875-332dff62b6e3"), // couple smiling in the front seats
  aboutBannerCar: unsplash("photo-1648020080870-55b157395d82"), // SUV front with LED light bar, dark studio
  contact: unsplash("photo-1783739486848-e19870bf782b"), // purple sports car in a showroom
  blog1: unsplash("photo-1692406069831-0bb7ea297645"), // sports cars in a showroom
  blog2: unsplash("photo-1620591310117-2a7946e5dc29"), // light blue SUV under a cloudy sky
  blog3: unsplash("photo-1759051980916-7ef4987c18ce"), // silver SUV with motion blur
  gallery1: unsplash("photo-1432462770865-65b70566d673"), // Mercedes cockpit and steering wheel
  gallery2: unsplash("photo-1766051183544-b810e2aca46d"), // luxury interior with ambient lighting
  gallery3: unsplash("photo-1664685593016-780cd72bc339"), // headlight close-up
} as const;
