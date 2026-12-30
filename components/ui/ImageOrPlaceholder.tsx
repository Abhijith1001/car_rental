import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/cn";
import { isUnsplash } from "@/lib/unsplash";
import { RemoteImage } from "./RemoteImage";

export type ImageOrPlaceholderProps = Omit<ImageProps, "src" | "alt"> & {
  src: string;
  alt: string;
  /** Whether the file exists in /public. When false a gray box of the same size is shown. */
  exists: boolean;
};

/**
 * Renders next/image, or a gray placeholder with the same classes (and so the
 * same size) when the image file is missing. Safe in client and server components.
 */
export function ImageOrPlaceholder({ src, alt, exists, className, fill, style, ...rest }: ImageOrPlaceholderProps) {
  if (!exists) {
    // Keep data-* attributes (e.g. data-reveal) on the placeholder too.
    const dataAttributes = Object.fromEntries(Object.entries(rest).filter(([key]) => key.startsWith("data-")));
    return (
      <div
        {...dataAttributes}
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        data-missing-image={src}
        title={`Missing image: public${src}`}
        className={cn("bg-placeholder", fill && "absolute inset-0 h-full w-full", className)}
        style={style}
      />
    );
  }
  if (isUnsplash(src)) {
    return <RemoteImage src={src} alt={alt} fill={fill} className={className} style={style} {...rest} />;
  }
  return <Image src={src} alt={alt} fill={fill} className={className} style={style} {...rest} />;
}
