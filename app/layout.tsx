import type { Metadata } from "next";
import { Amiri, IBM_Plex_Sans_Arabic, Inter } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import "./globals.css";

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-arabic-display",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic-ui",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-english-ui",
});

export const metadata: Metadata = {
  title: {
    default: "صَحِيفَة | SAHEEFA",
    template: "%s | صَحِيفَة",
  },
  description:
    "دفاتر وتنظيم يومي عربي هادئ يجمع المعرفة والقراءة والعبادة والعمل والعناية بالحياة.",
  applicationName: "SAHEEFA",
  icons: {
    icon: "/sahifa_logo.png",
    apple: "/sahifa_logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" className={`${amiri.variable} ${ibmPlexArabic.variable} ${inter.variable} h-full scroll-smooth scroll-pt-24 font-sans antialiased`}>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <a
          className="absolute inset-s-3 top-3 z-20 -translate-y-[160%] rounded-md bg-primary px-4 py-3 text-primary-foreground focus:translate-y-0"
          href="#main-content"
        >
          انتقل إلى المحتوى
        </a>
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
