import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

/**
 * A logo with a light and a dark file. Both are in the HTML and CSS shows the
 * right one, so the first paint never waits for JavaScript. A hidden lazy
 * image is not downloaded.
 */
export function ThemedImage({
  src,
  darkSrc,
  alt,
  className,
  ...props
}: Omit<ImageProps, "src"> & { src: string; darkSrc: string }) {
  return (
    <>
      <Image
        {...props}
        src={src}
        alt={alt}
        data-themed=""
        className={cn(className, "dark:hidden")}
      />
      <Image
        {...props}
        src={darkSrc}
        alt={alt}
        data-themed=""
        className={cn(className, "hidden dark:block")}
      />
    </>
  );
}
