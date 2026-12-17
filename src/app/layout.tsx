import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE } from "@/data/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const title = "Medical Marijuana Card Irvine, CA | Online Evaluation";
const description =
  "Get a medical marijuana evaluation in Irvine, California. Connect with licensed healthcare professionals through a convenient online process.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: SITE.url,
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/telehealth-consultation.jpg",
        width: 1280,
        height: 853,
        alt: "Patient meeting a clinician through an online medical evaluation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/telehealth-consultation.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} h-full overflow-x-clip`}
    >
      <body
        id="top"
        className="flex min-h-full w-full min-w-0 flex-col overflow-x-clip bg-surface font-sans text-text antialiased selection:bg-primary/15"
      >
        <SmoothScroll>
          <JsonLd />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to content
          </a>
          <Header />
          <main id="main-content" className="relative z-0 flex-1 w-full min-w-0 overflow-x-clip">
            <Breadcrumbs />
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
