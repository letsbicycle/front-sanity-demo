import React from "react";
import Image from "next/image";
import { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { urlFor } from "@/sanity/lib/image";

export type ImageWithDescriptionProps = {
  image: SanityImageSource;
  alt: string;
  description?: string;
};

export const getDimensionsFromRef = (
  source: SanityImageSource
): { width: number; height: number } | null => {
  try {
    const ref = (() => {
      if (typeof source === "object" && source !== null) {
        const sourceObject = source as Record<string, unknown>;
        const asset = sourceObject["asset"];
        if (typeof asset === "object" && asset !== null) {
          const assetObject = asset as Record<string, unknown>;
          const refValue = assetObject["_ref"];
          if (typeof refValue === "string") return refValue;
          const idValue = assetObject["_id"];
          if (typeof idValue === "string") return idValue;
        }
      }
      return null;
    })();

    if (ref) {
      const match = ref.match(/-(\d+)x(\d+)-/);
      if (match) {
        return { width: parseInt(match[1], 10), height: parseInt(match[2], 10) };
      }
    }
  } catch {
    // noop – fall back to default dimensions
  }
  return null;
};

export default function ImageWithDescription({ image, alt, description }: ImageWithDescriptionProps) {

  const intrinsic = image ? getDimensionsFromRef(image) : null;
  const width = intrinsic?.width ?? 1600;
  const height = intrinsic?.height ?? 900;

  return (
    <figure className="space-y-3">
      {image ? (
        <Image
          src={urlFor(image).width(1600).auto("format").url()}
          alt={alt}
          width={width}
          height={height}
          sizes="100vw"
          className="w-full h-auto rounded-lg"
        />
      ) : null}
      {description ? (
        <figcaption className="text-sm text-muted">
          {description}
        </figcaption>
      ) : null}
    </figure>
  );
}

