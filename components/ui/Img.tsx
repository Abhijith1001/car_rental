import { imageExists } from "@/lib/images";
import { ImageOrPlaceholder, type ImageOrPlaceholderProps } from "./ImageOrPlaceholder";

/** Server-side image: checks /public for the file and falls back to a gray placeholder. */
export function Img(props: Omit<ImageOrPlaceholderProps, "exists">) {
  return <ImageOrPlaceholder {...props} exists={imageExists(props.src)} />;
}
