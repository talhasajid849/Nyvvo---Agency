import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nyvvo | AI Automation Agency",
    short_name: "Nyvvo",
    description:
      "Nyvvo builds intelligent AI assistants and workflow systems that automatically handle calls, chats, bookings, and business operations 24/7.",
    start_url: "/",
    display: "standalone",
    background_color: "#010714",
    theme_color: "#2F80FF",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  }
}
