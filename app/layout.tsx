import { Fraunces, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import OrganizationSchema from "@/components/schema/OrganizationSchema";
import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import MandalaBackdrop from "@/components/decor/MandalaBackdrop";
import { getMetadata } from "@/lib/seo";
import "lenis/dist/lenis.css";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
  style: ["normal", "italic"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = getMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${fraunces.variable} ${hanken.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col">
        <OrganizationSchema />
        <MandalaBackdrop />
        <SmoothScrollProvider>
          <div className="relative z-10 flex min-h-full flex-1 flex-col">
            <Nav />
            <main className="min-h-screen flex-1">{children}</main>
            <Footer />
          </div>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
