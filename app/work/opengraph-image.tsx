import { ogImageContentType, ogImageSize, renderOgImage } from "@/lib/og-shared"

export const size = ogImageSize
export const contentType = ogImageContentType

export default function Image() {
  return renderOgImage(
    "Custom AI Systems, Built and Running",
    "See the AI agents and automation platforms Nyvvo has designed, built, and shipped to production."
  )
}
