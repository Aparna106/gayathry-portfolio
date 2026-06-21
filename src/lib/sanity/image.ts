import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { getSanityClient, sanityConfig } from "./client";

const builder = imageUrlBuilder({
  projectId: sanityConfig.projectId,
  dataset: sanityConfig.dataset,
});

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

export function getSanityImageUrl(
  source: SanityImageSource | undefined,
  width: number,
  height?: number
): string | undefined {
  if (!source || !getSanityClient()) return undefined;

  let img = urlFor(source).width(width).auto("format").quality(85);
  if (height) img = img.height(height).fit("crop");
  return img.url();
}
