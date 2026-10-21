import { ogImageContentType, ogImageSize, renderOgImage } from "@/lib/og-shared"

export const size = ogImageSize
export const contentType = ogImageContentType

export default function Image() {
  return renderOgImage(
    "Frequently Asked Questions",
    "Everything you need to know about Nyvvo's AI automation, security, integrations, and billing."
  )
}
