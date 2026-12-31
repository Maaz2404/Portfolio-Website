import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://maazahmad.tech"),
  title: "Maaz Ahmad | AI Systems & Automation",
  description:
    "Automate the processes that run your business, so you can set up even more processes that save your time and make you more money.",
  openGraph: {
    title: "Maaz Ahmad | AI Systems & Automation",
    description:
      "AI ordering assistants, automated outreach systems, and custom business workflows that run around the clock.",
    url: "https://maazahmad.tech",
    siteName: "Maaz Ahmad",
    type: "website",
    images: [
      {
        url: "/outreach-poster.png",
        width: 1280,
        height: 720,
        alt: "Maaz Ahmad AI Systems Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maaz Ahmad | AI Systems & Automation",
    description:
      "AI ordering assistants, automated outreach systems, and custom business workflows that run around the clock.",
    images: ["/outreach-poster.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sora.variable} ${inter.variable}`}>{children}</body>
    </html>
  );
}
