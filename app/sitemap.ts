import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://dawn-andrei-pamesa.vercel.app/" },
    { url: "https://dawn-andrei-pamesa.vercel.app/work/job-market-pipeline" },
    { url: "https://dawn-andrei-pamesa.vercel.app/work/andyhub" },
  ];
}
