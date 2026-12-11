import type { MetadataRoute } from "next";
import { domain, isPrivatePreview } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  if (!domain || isPrivatePreview()) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/media-local/" },
    sitemap: new URL("/sitemap.xml", domain).href,
  };
}
