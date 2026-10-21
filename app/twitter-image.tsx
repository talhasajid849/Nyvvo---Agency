import { ogImageContentType, ogImageSize, renderOgImage } from "@/lib/og-shared"

export const size = ogImageSize
export const contentType = ogImageContentType

export default function Image() {
  return renderOgImage(
    "Secure. Smart. Automated.",
    "AI assistants and workflow automation that handle calls, chats, and bookings 24/7."
  )
}
