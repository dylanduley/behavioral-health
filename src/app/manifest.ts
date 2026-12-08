import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Steady",
    short_name: "Steady",
    description: "Practice what you learn in therapy. A CBT companion for between sessions. Portfolio demo with synthetic data.",
    start_url: "/today",
    display: "standalone",
    background_color: "#eeeee6",
    theme_color: "#2f5c41",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
