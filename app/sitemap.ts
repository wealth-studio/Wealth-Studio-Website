import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wealth-studio-website.vercel.app";
  const routes = ["", "/product-design", "/software-development", "/quantity-surveying", "/about", "/contact", "/product-design/optob-ride", "/product-design/debiz-food", "/product-design/ajochain"];
  return routes.map((route) => ({ url: `${base}${route}`, changeFrequency: route === "" ? "weekly" : "monthly", priority: route === "" ? 1 : 0.7 }));
}
