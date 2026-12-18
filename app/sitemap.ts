import type { MetadataRoute } from "next"
import { caseStudies } from "@/data/case-studies"

const baseUrl = "https://nyvvo.com"

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; priority: number }[] = [
    { path: "", changeFrequency: "weekly", priority: 1 },
    { path: "/marcel", changeFrequency: "weekly", priority: 0.95 },
    { path: "/work", changeFrequency: "monthly", priority: 0.8 },
    ...caseStudies.map((study) => ({
      path: `/work/${study.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { path: "/faq", changeFrequency: "monthly", priority: 0.7 },
    { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
  ]

  const lastModified = new Date()

  return routes.map(({ path, changeFrequency, priority }) => ({
    url: `${baseUrl}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }))
}
