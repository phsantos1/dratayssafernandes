import type { MetadataRoute } from "next";
import { domain, isPrivatePreview } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return domain && !isPrivatePreview() ? [{ url: new URL("/", domain).href }] : [];
}
