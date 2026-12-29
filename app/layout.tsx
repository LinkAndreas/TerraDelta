import type { Metadata, Viewport } from "next";
import "./globals.css";
import Providers from "@/components/Providers";
import { SITE_URL } from "@/lib/site";

// German, like the server-rendered page (Providers starts in German).
const title = "TerraDelta – Veränderungserkennung für Orthophotos";
const description =
  "Vergleiche zwei Orthophotos derselben Fläche: TerraDelta findet per KI neue und abgerissene Gebäude, Straßen und Landentwicklung. Mit Demo, Open Source.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: "TerraDelta",
  alternates: { canonical: "/" },
  openGraph: {
    siteName: "TerraDelta",
    title,
    description,
    type: "website",
    locale: "de_DE",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Zwei Orthophotos derselben Fläche im Vergleich" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, "max-image-preview": "large" },
};

// Without this, mobile browsers assume a ~980px desktop-width layout and
// render the whole page zoomed out to fit — the app "looks tiny" on a
// phone even though every component already has real mobile breakpoints.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
