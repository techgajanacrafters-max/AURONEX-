import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Target,
  Compass,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import CTABanner from "@/components/CTABanner";
import { COMPANY_INFO, CORE_CAPABILITIES } from "@/data/siteData";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about AURONEX INDIA GCC PRIVATE LIMITED — our industrial automation vision, mission, engineering approach, and core capabilities.",
};

const ENGINEERING_APPROACH = [
  {
    step: "01",
    title: "Process-First Requirement Discovery",
    detail:
      "Every engagement begins by understanding mechanical constraints, cycle targets, safety requirements, and operator workflows before selecting hardware or writing logic.",
  },
  {
    step: "02",
    title: "Modular & Maintainable Architecture",
    detail:
      "We structure PLC programs, HMI screens, and electrical schematics around clear naming standards so plant maintenance teams can diagnose and extend systems with confidence.",
  },
  {
    step: "03",
    title: "Validation Before Site Deployment",
    detail:
      "Simulated I/O testing, interlock verification, and pre-dispatch panel inspection minimize commissioning risk and reduce unplanned downtime at the plant.",
  },
];

const WHY_AURONEX_PILLARS = [
  "Focused domain specialization in industrial automation and smart manufacturing",
  "Disciplined adherence to electrical safety, EMC separation, and clean panel layouts",
  "Transparent technical documentation, schematics, and as-built logic handovers",
  "Vendor-agnostic engineering tailored to your plant standards and operational goals",
];

export default function AboutPage() {
  return (
    <>
      {/* 1. ABOUT AURONEX HERO */}
      <section className="relative overflow-hidden bg-[#071429] bg-engineering-grid text-white py-14 sm:py-20 border-b border-[#0977D2]/30">
        <div
          aria-hidden="true"
          className="absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#0977D2]/25 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-4">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#0FA5E9]/35 bg-[#071429]/80 px-3.5 py-1">
              <span className="h-2 w-2 rounded-full bg-[#0FA5E9]" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0FA5E9]">
                Corporate &amp; Engineering Identity
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              {COMPANY_INFO.legalName}
            </h1>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
              An industrial automation and engineering solutions company
              dedicated to building reliable control architectures,
              intelligent monitoring systems, and connected manufacturing
              operations.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="rounded border border-[#64748C]/40 bg-[#071429]/80 px-3 py-1 text-xs font-semibold text-white/85">
                Control Engineering
              </span>
              <span className="rounded border border-[#64748C]/40 bg-[#071429]/80 px-3 py-1 text-xs font-semibold text-white/85">
                Plant Digitalization
              </span>
              <span className="rounded border border-[#64748C]/40 bg-[#071429]/80 px-3 py-1 text-xs font-semibold text-white/85">
                Panel &amp; OT Integration
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHO WE ARE */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeader
                eyebrow="Who We Are"
                title="Engineering Clarity for Complex Industrial Environments"
              />
              <p className="text-base leading-relaxed text-[#64748C]">
                {COMPANY_INFO.legalName} operates at the intersection of
                industrial control engineering and digital manufacturing. We
                support manufacturing facilities, process plants, and equipment
                builders seeking dependable automation systems that perform
                consistently under demanding shop-floor conditions.
              </p>
              <p className="text-base leading-relaxed text-[#64748C]">
                Our engineering focus spans from foundational control hardware—such
                as PLC/MCC panels and field instrumentation—through supervisory
                SCADA, ergonomic HMIs, Industrial IoT telemetry, robotics workcell
                integration, and MES digitalization.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-2 rounded bg-gradient-to-r from-[#0977D2] via-[#0FA5E9] to-[#0977D2] bg-[length:200%_100%] bg-left px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#0977D2]/25 transition-all duration-300 hover:bg-right"
                >
                  Explore Our Solutions
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/industries"
                  className="inline-flex items-center gap-2 rounded border border-[#071429] px-6 py-3 text-sm font-semibold text-[#071429] transition-colors hover:bg-[#071429] hover:text-white"
                >
                  Target Industries
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#64748C]/25 shadow-lg">
                <Image
                  src="/images/about-engineering.jpg"
                  alt="AURONEX industrial automation control cabinet testing and engineering environment"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 & 4. OUR VISION & OUR MISSION */}
      <section className="bg-[#64748C]/5 py-16 sm:py-20 border-y border-[#64748C]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Vision */}
            <div className="rounded-lg border border-[#0FA5E9]/40 bg-gradient-to-br from-[#071429] via-[#0977D2]/40 to-[#0FA5E9]/25 bg-[#071429] p-8 sm:p-10 text-white shadow-xl shadow-[#0977D2]/20">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#0FA5E9]/15 text-[#0FA5E9] mb-6">
                <Compass className="h-6 w-6" aria-hidden="true" />
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0FA5E9]">
                Our Vision
              </span>
              <h2 className="mt-2 text-2xl font-bold text-white">
                Advancing Intelligent, Resilient Manufacturing
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/80">
                To be a trusted industrial automation engineering partner
                recognized for dependable control architectures, transparent
                engineering practices, and practical smart-manufacturing
                solutions that empower industries to operate with higher safety,
                precision, and efficiency.
              </p>
            </div>

            {/* Mission */}
            <div className="rounded-lg border border-[#64748C]/25 bg-white p-8 sm:p-10 text-[#071429] shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-gradient-to-br from-[#071429] to-[#0977D2] text-white mb-6">
                <Target className="h-6 w-6" aria-hidden="true" />
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0977D2]">
                Our Mission
              </span>
              <h2 className="mt-2 text-2xl font-bold text-[#071429]">
                Delivering Practical, Maintainable Automation
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#64748C]">
                To engineer robust PLC, SCADA, HMI, IIoT, robotics, and control
                panel solutions grounded in real shop-floor requirements—combining
                structured design, thorough pre-deployment validation, and
                responsive technical support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. OUR CORE EXPERTISE */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Core Expertise"
            title="Integrated Control & Digitalization Disciplines"
            description="Every discipline works together as part of a unified plant automation architecture."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_CAPABILITIES.map((cap) => (
              <div
                key={cap.code}
                className="rounded-lg border border-[#64748C]/25 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-[#071429] font-mono text-xs font-bold text-[#0FA5E9]">
                    {cap.code}
                  </span>
                  <h3 className="text-base font-bold text-[#071429]">
                    {cap.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#64748C]">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR ENGINEERING APPROACH */}
      <section className="bg-[#071429] bg-engineering-grid py-16 sm:py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Engineering Approach"
            title="How We Architect Reliable Systems"
            description="A disciplined methodology designed to reduce commissioning risk and maximize long-term maintainability."
            theme="dark"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ENGINEERING_APPROACH.map((item) => (
              <div
                key={item.step}
                className="rounded-lg border border-[#64748C]/35 bg-[#071429]/85 p-7"
              >
                <span className="font-mono text-2xl font-extrabold text-[#0FA5E9]">
                  {item.step}
                </span>
                <h3 className="mt-3 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY AURONEX */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-[#64748C]/25 bg-[#64748C]/5 p-8 sm:p-12 shadow-sm">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5 space-y-4">
                <div className="inline-flex items-center gap-2.5">
                  <span
                    className="h-0.5 w-6 bg-gradient-to-r from-[#0977D2] to-[#0FA5E9]"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0977D2]">
                    Why AURONEX
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#071429]">
                  Committed to Technical Integrity
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#64748C]">
                  Industrial systems must perform reliably year after year. Our
                  engineering culture prioritizes clean execution, thorough
                  validation, and honest technical collaboration.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {WHY_AURONEX_PILLARS.map((pillar) => (
                  <div
                    key={pillar}
                    className="flex items-start gap-3 rounded-md border border-[#64748C]/20 bg-white p-4"
                  >
                    <CheckCircle2
                      className="h-5 w-5 text-[#0977D2] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-[#071429] leading-snug">
                      {pillar}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CONTACT CTA */}
      <CTABanner
        eyebrow="Start a Conversation"
        title="Discuss Your Plant Automation Requirements"
        description="Reach out to AURONEX INDIA GCC PRIVATE LIMITED to explore control system design, SCADA modernization, or custom panel engineering."
      />
    </>
  );
}
