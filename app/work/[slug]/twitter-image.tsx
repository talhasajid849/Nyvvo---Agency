import { ogImageContentType, ogImageSize, renderOgImage } from "@/lib/og-shared"
import { getCaseStudyBySlug } from "@/data/case-studies"

export const size = ogImageSize
export const contentType = ogImageContentType

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const study = getCaseStudyBySlug(slug)
  return renderOgImage(
    study?.name ?? "Case Study",
    study?.tagline ?? "AI systems designed, built, and shipped to production by Nyvvo."
  )
}
