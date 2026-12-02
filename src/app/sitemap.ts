import type { MetadataRoute } from "next";
import { siteOrigin } from "../lib/site-origin";
import { pages } from "../lib/routes";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...pages.map((page) => "/" + page.slug.join("/") + "/")].map(
    (path) => ({ url: (siteOrigin ?? "") + path }),
  );
}
