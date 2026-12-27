import type { MetadataRoute } from "next";
import { site } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/seviro"].map((p) => ({ url: `${site.url}${p}` }));
}
