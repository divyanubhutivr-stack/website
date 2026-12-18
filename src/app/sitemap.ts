import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/experiences", "/new-products", "/franchise", "/sectors", "/start-a-centre", "/collaboration", "/distribution", "/service-center", "/policies", "/guidelines", "/careers", "/contact"].map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "weekly",
    priority: p === "" ? 1 : 0.8,
  }));
}
