import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Fraunces, Inter } from "next/font/google";
import "./globals.css";
import "./train/train.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-serif", display: "swap" });
const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-board",
  display: "swap",
});

const title = "Beth Ashcroft · Software Developer";
const description =
  "Beth Ashcroft is a software developer from Wigan: C# and SQL by trade, React and TypeScript by choice. Her career so far, laid out as a travelling exhibition on a night train.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bethashcroft.com"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Beth Ashcroft",
    locale: "en_GB",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1020",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${fraunces.variable} ${barlow.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
