import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return ["", "/minefriend", "/servers", "/portfolio/sw1ft_z", "/contact", "/privacy", "/terms"].map((p) => ({ url: `${base}${p}` }));
}
