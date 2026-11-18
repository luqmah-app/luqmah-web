import type { Metadata, Viewport } from "next";
import { Baloo_Bhaijaan_2, Figtree } from "next/font/google";
import "./globals.css";

// Headings, buttons and the Arabic name (Baloo covers Latin and Arabic).
const baloo = Baloo_Bhaijaan_2({
  variable: "--font-baloo",
  subsets: ["latin", "arabic"],
  weight: ["700", "800"],
});

// Body text, forms and tables.
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://luqmah.app"),
  title: "Luqmah",
  description:
    "Free halal ingredient checks for packaged food in the US. Scholar-reviewed verdicts with the reason for each one.",
  openGraph: {
    title: "Luqmah",
    description: "Know what's in every bite.",
    siteName: "Luqmah",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#F25C2A",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${baloo.variable} ${figtree.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
