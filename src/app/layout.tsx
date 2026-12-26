import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { COMPANY_INFO } from "@/data/siteData";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.auronexgcc.com"
  ),
  title: {
    default: `${COMPANY_INFO.legalName} | Industrial Automation & Smart Manufacturing`,
    template: `%s | ${COMPANY_INFO.shortName} India`,
  },
  description:
    "AURONEX INDIA GCC PRIVATE LIMITED delivers intelligent industrial automation, PLC/SCADA engineering, HMI, Industrial IoT, robotics integration, MES, and control panel engineering.",
  keywords: [
    "AURONEX INDIA GCC PRIVATE LIMITED",
    "Industrial Automation",
    "PLC Programming",
    "SCADA Systems",
    "HMI Development",
    "Industrial IoT",
    "Smart Manufacturing",
    "Control Panel Engineering",
    "MES Digitalization",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: COMPANY_INFO.legalName,
    title: `${COMPANY_INFO.legalName} | Engineering Intelligent Automation`,
    description:
      "Delivering intelligent industrial automation and engineering solutions designed to enhance operational efficiency, improve process reliability, and support smarter manufacturing.",
    images: [
      {
        url: "/images/og-preview.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "AURONEX INDIA GCC PRIVATE LIMITED",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY_INFO.legalName} | Engineering Intelligent Automation`,
    description:
      "Delivering intelligent industrial automation and engineering solutions designed to enhance operational efficiency, improve process reliability, and support smarter manufacturing.",
    images: ["/images/og-preview.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#FFFFFF] text-[#071429]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
