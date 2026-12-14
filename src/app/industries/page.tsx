import type { Metadata } from "next";
import Image from "next/image";
import IndustriesClient from "@/components/IndustriesClient";
import CTABanner from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Proposed industrial sectors served by AURONEX INDIA GCC PRIVATE LIMITED: Automotive, Pharmaceuticals, Food & Beverage, Power & Energy, Chemical & Process, and Textile & Packaging.",
};

export default function IndustriesPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#071429] text-white py-14 sm:py-20 border-b border-[#0977D2]/30">
        <div className="absolute inset-0">
          <Image
            src="/images/industry-automotive.jpg"
            alt="Automated manufacturing production line"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#071429]/95 via-[#071429]/80 to-[#0977D2]/35"
          />
          <div
            aria-hidden="true"
            className="absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#0FA5E9]/20 blur-3xl"
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-4">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#0FA5E9]/35 bg-[#071429]/80 px-3.5 py-1">
              <span className="h-2 w-2 rounded-full bg-[#0FA5E9]" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0FA5E9]">
                Proposed Industry Sectors
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Industries Engineered for Intelligent Automation
            </h1>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
              Explore the proposed industrial domains where AURONEX automation,
              control systems, and digitalization architectures address
              sector-specific operational challenges.
            </p>
          </div>
        </div>
      </section>

      {/* Main Industries Content */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <IndustriesClient />
        </div>
      </section>

      <CTABanner
        eyebrow="Industry Consultation"
        title="Have a Sector-Specific Automation Requirement?"
        description="Share your process specifications or modernization objectives with AURONEX INDIA GCC PRIVATE LIMITED."
      />
    </>
  );
}
