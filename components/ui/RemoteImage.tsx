"use client";

import Image, { type ImageLoader, type ImageProps } from "next/image";

/** Asks Unsplash's CDN for the exact width next/image needs, so photos are resized at the edge. */
const unsplashLoader: ImageLoader = ({ src, width, quality }) => {
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 75));
  return url.toString();
};

/** next/image for photos on images.unsplash.com (the loader must live in a client component). */
export function RemoteImage({ alt, ...props }: Omit<ImageProps, "loader">) {
  return <Image alt={alt} {...props} loader={unsplashLoader} />;
}
