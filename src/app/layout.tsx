import type { Metadata, Viewport } from "next";
import { Public_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { ScrollToTop } from "@/components/scroll-to-top";

const inter = Public_Sans({ subsets: ["latin"], variable: "--font-inter" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" });

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000";

const title = "Steady: CBT companion (portfolio demo)";
const description =
  "Practice what you learn in therapy. A client app for check-ins and CBT exercises, and a clinician dashboard for session prep. A product design case study with synthetic data.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s · Steady" },
  description,
  applicationName: "Steady",
  icons: { icon: "/icon.svg" },
  openGraph: { type: "website", siteName: "Steady", title, description },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eeeee6" },
    { media: "(prefers-color-scheme: dark)", color: "#16191f" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var a=JSON.parse(localStorage.getItem("steady-appearance")||"{}");var d=document.documentElement;if(a.theme==="dark")d.classList.add("dark");if(a.theme==="light")d.classList.add("light");if(a.contrast)d.classList.add("contrast");if(a.text&&a.text!==100)d.style.fontSize=a.text+"%";}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-dvh">
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
