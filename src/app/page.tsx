import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Cpu,
  MonitorCheck,
  Network,
  ShieldCheck,
  Layers,
  Wrench,
  CheckCircle2,
} from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import CTABanner from "@/components/CTABanner";
import CursorGrid from "@/components/CursorGrid";
import {
  COMPANY_INFO,
  CORE_CAPABILITIES,
  INDUSTRIES_DATA,
  SOLUTIONS_DATA,
  PROPOSED_WORKFLOW,
} from "@/data/siteData";

export const metadata: Metadata = {
  title: `${COMPANY_INFO.legalName} | Engineering Intelligent Automation`,
  description:
    "Delivering intelligent industrial automation and engineering solutions designed to enhance operational efficiency, improve process reliability, and support smarter manufacturing.",
};

const WHY_CHOOSE_ITEMS = [
  {
    icon: ShieldCheck,
    title: "Engineering-First Discipline",
    description:
      "Structured documentation, IEC-aligned PLC codebases, and thorough pre-dispatch validation form the foundation of every control system we design.",
  },
  {
    icon: Layers,
    title: "Unified OT-to-IT Architecture",
    description:
      "We bridge field-level sensors, PLCs, and drives with SCADA, MES, and IIoT telemetry without compromising deterministic machine safety.",
  },
  {
    icon: Wrench,
    title: "Serviceable, Modular Builds",
    description:
      "Cleanly labeled control panels, standardized fault diagnostics, and modular software blocks ensure plant maintenance teams can troubleshoot rapidly.",
  },
  {
    icon: Network,
    title: "Multi-Vendor Interoperability",
    description:
      "Designed to integrate seamlessly across heterogeneous industrial controllers, drives, fieldbus networks, and existing plant utilities.",
  },
];

const TECH_STACK_GROUPS = [
  {
    category: "Control & Motion",
    items: [
      "IEC 61131-3 PLC Logic",
      "Redundant CPU Topologies",
      "Multi-Axis Servo & VFD Drives",
      "Safety PLC Interlocks",
    ],
  },
  {
    category: "Supervisory & Visualization",
    items: [
      "Plant-Wide SCADA Systems",
      "ISA-101 Operator HMIs",
      "Alarm Rationalization",
      "Historian & Automated Reporting",
    ],
  },
  {
    category: "Industrial Connectivity",
    items: [
      "OPC UA & MQTT Telemetry",
      "Profinet & EtherNet/IP",
      "Modbus TCP / RTU & IEC 61850",
      "Segmented OT Firewalls",
    ],
  },
  {
    category: "Digitalization & Hardware",
    items: [
      "MES Traceability & Genealogy",
      "Edge IIoT Condition Monitoring",
      "Custom MCC / PCC / PLC Panels",
      "Electrical CAD & FAT Validation",
    ],
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. PREMIUM HERO SECTION */}
      <section className="relative overflow-hidden bg-[#071429] text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-automation.jpg"
            alt="Smart industrial manufacturing floor with automated robotic arms and assembly lines"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#071429]/95 via-[#071429]/78 to-[#0977D2]/35"
          />
          <div
            aria-hidden="true"
            className="absolute -top-24 right-0 h-[28rem] w-[28rem] rounded-full bg-[#0FA5E9]/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-[#0977D2]/25 blur-3xl"
          />
        </div>

        <CursorGrid
          cellSize={60}
          color="#0FA5E9"
          highlight="area"
          gridStyle="lines"
          radius={140}
          holdTime={400}
          fadeDuration={800}
          fillOpacity={0.07}
          gridOpacity={0.09}
          spotlight={0.6}
          clickPulse
        >
          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
            <div className="max-w-4xl space-y-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#0FA5E9]/40 bg-[#071429]/85 px-4 py-1.5 backdrop-blur-sm">
                <span
                  className="h-2 w-2 rounded-full bg-[#0FA5E9]"
                  aria-hidden="true"
                />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-white">
                  {COMPANY_INFO.legalName}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.1] text-white">
                Engineering{" "}
                <span className="bg-gradient-to-r from-white via-[#0FA5E9] to-[#0977D2] bg-clip-text text-transparent">
                  Intelligent Automation
                </span>{" "}
                for Modern Industries.
              </h1>

              <p className="text-base sm:text-lg lg:text-xl leading-relaxed text-white/85 max-w-2xl">
                Delivering intelligent industrial automation and engineering
                solutions designed to enhance operational efficiency, improve
                process reliability and support smarter manufacturing.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link
                  href="/solutions"
                  className="inline-flex items-center justify-center gap-2.5 rounded bg-gradient-to-r from-[#0977D2] via-[#0FA5E9] to-[#0977D2] bg-[length:200%_100%] bg-left px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0977D2]/35 transition-all duration-300 hover:bg-right hover:shadow-[#0FA5E9]/40"
                >
                  Explore Our Solutions
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2.5 rounded border border-[#64748C]/60 bg-[#071429]/70 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-[#0FA5E9] hover:text-[#0FA5E9]"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Engineering Pillars Strip */}
            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 border-t border-[#64748C]/30 pt-7">
              <div className="flex items-start gap-3">
                <Cpu className="h-5 w-5 text-[#0FA5E9] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    Deterministic Control
                  </p>
                  <p className="text-xs text-white/70 mt-0.5">
                    PLC, motion, and safety-interlocked automation systems
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MonitorCheck className="h-5 w-5 text-[#0FA5E9] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    Supervisory Visibility
                  </p>
                  <p className="text-xs text-white/70 mt-0.5">
                    SCADA, HMI, and real-time plant telemetry architectures
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Network className="h-5 w-5 text-[#0FA5E9] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    Smart Manufacturing
                  </p>
                  <p className="text-xs text-white/70 mt-0.5">
                    IIoT edge connectivity, MES traceability, and panel engineering
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CursorGrid>
      </section>

      {/* 2. COMPANY INTRODUCTION */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeader
                eyebrow="Corporate Overview"
                title="Precision Automation Built for Industrial Reliability"
                description="AURONEX INDIA GCC PRIVATE LIMITED is an industrial automation and engineering solutions organization focused on helping manufacturing and process enterprises modernize plant operations."
              />
              <p className="text-base leading-relaxed text-[#64748C]">
                From deterministic PLC logic and custom electrical control
                panels to plant-wide SCADA, robotics integration, and Industrial
                IoT telemetry, our engineering approach prioritizes process
                stability, maintainability, and measurable operational clarity.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#071429] border-b-2 border-[#0977D2] pb-1 transition-colors hover:text-[#0977D2]"
                >
                  Learn More About AURONEX
                  <ArrowRight className="h-4 w-4 text-[#0FA5E9]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#64748C]/25 shadow-lg">
                <Image
                  src="/images/about-engineering.jpg"
                  alt="Industrial automation control cabinet testing bay and engineering lab"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE AUTOMATION CAPABILITIES */}
      <section className="bg-gradient-to-b from-[#071429] to-[#0977D2]/20 bg-[#071429] bg-engineering-grid py-16 sm:py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Core Capabilities"
            title="End-to-End Automation Engineering"
            description="Structured hardware and software capabilities spanning field instrumentation, machine control, supervisory monitoring, and digital manufacturing."
            theme="dark"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CORE_CAPABILITIES.map((cap) => (
              <div
                key={cap.code}
                className="group rounded-lg border border-[#64748C]/30 bg-[#071429]/90 p-7 transition-all duration-200 hover:border-[#0FA5E9]/70 hover:shadow-lg hover:shadow-[#0977D2]/15 hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-bold tracking-widest text-[#0FA5E9]">
                    CAPABILITY // {cap.code}
                  </span>
                  <span
                    className="h-2 w-2 rounded-full bg-[#0977D2] group-hover:bg-[#0FA5E9] transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-lg font-bold text-white mb-2.5">
                  {cap.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/75">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INDUSTRIES WE SERVE */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeader
              eyebrow="Target Sectors"
              title="Industries We Serve"
              description="Proposed industrial sectors where AURONEX automation, control, and digitalization architectures address demanding operational requirements."
            />
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 rounded border border-[#071429] px-5 py-2.5 text-sm font-semibold text-[#071429] transition-colors hover:bg-[#071429] hover:text-white shrink-0 self-start md:self-auto"
            >
              View All Industries
              <ArrowRight className="h-4 w-4 text-[#0977D2]" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES_DATA.map((industry) => (
              <Link
                key={industry.id}
                href={`/industries#${industry.id}`}
                className="group flex flex-col overflow-hidden rounded-lg border border-[#64748C]/25 bg-white shadow-sm transition-all duration-200 hover:border-[#0977D2] hover:shadow-md hover:shadow-[#0977D2]/10"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#071429]">
                  <Image
                    src={industry.image}
                    alt={industry.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="font-mono text-xs font-semibold text-[#0977D2] mb-1.5">
                    {industry.code}
                  </span>
                  <h3 className="text-lg font-bold text-[#071429] group-hover:text-[#0977D2] transition-colors">
                    {industry.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748C] flex-1">
                    {industry.shortDescription}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#071429] group-hover:text-[#0977D2]">
                    Explore Sector
                    <ArrowRight className="h-3.5 w-3.5 text-[#0FA5E9]" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR SOLUTIONS */}
      <section className="bg-[#64748C]/5 py-16 sm:py-24 border-y border-[#64748C]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeader
              eyebrow="Automation Portfolio"
              title="Our Industrial Solutions"
              description="Comprehensive engineering disciplines engineered to modernize machines, production lines, and plant-wide control rooms."
            />
            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 rounded bg-gradient-to-r from-[#0977D2] via-[#0FA5E9] to-[#0977D2] bg-[length:200%_100%] bg-left px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#0977D2]/25 transition-all duration-300 hover:bg-right shrink-0 self-start md:self-auto"
            >
              Explore Detailed Solutions
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SOLUTIONS_DATA.map((solution) => (
              <Link
                key={solution.id}
                href={`/solutions#${solution.id}`}
                className="group flex flex-col justify-between rounded-lg border border-[#64748C]/25 bg-white p-6 transition-all duration-200 hover:border-[#0977D2] hover:shadow-md hover:shadow-[#0977D2]/10"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-[#071429] font-mono text-xs font-bold text-white group-hover:bg-gradient-to-r group-hover:from-[#0977D2] group-hover:to-[#0FA5E9] transition-all">
                      {solution.number}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-[#64748C]/60 group-hover:text-[#0977D2] transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-base font-bold text-[#071429] leading-snug">
                    {solution.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#64748C]">
                    {solution.subtitle}
                  </p>
                </div>
                <span className="mt-5 text-xs font-semibold text-[#0977D2] group-hover:text-[#0FA5E9]">
                  View Specifications &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE AURONEX */}
      <section className="bg-white bg-engineering-grid-light py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Why AURONEX"
            title="Built on Engineering Rigor and Operational Clarity"
            description="Every system we architect is designed around predictable uptime, clean documentation, and long-term plant serviceability."
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-5 rounded-lg border border-[#64748C]/25 bg-white p-7 shadow-sm"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[#071429] to-[#0977D2] text-white shadow-sm">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#071429]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#64748C]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. TECHNOLOGY & ENGINEERING EXPERTISE */}
      <section className="bg-gradient-to-br from-[#071429] via-[#071429] to-[#0977D2]/40 bg-[#071429] bg-engineering-grid py-16 sm:py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Technology Stack"
            title="Technology & Engineering Expertise"
            description="Standards-driven automation across control hardware, industrial protocols, supervisory software, and shop-floor digitalization."
            theme="dark"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_STACK_GROUPS.map((group) => (
              <div
                key={group.category}
                className="rounded-lg border border-[#64748C]/35 bg-[#071429]/85 p-6"
              >
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#0FA5E9] pb-3 border-b border-[#64748C]/30">
                  {group.category}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-white/85"
                    >
                      <CheckCircle2
                        className="h-4 w-4 text-[#0FA5E9] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PROJECT EXECUTION APPROACH */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Proposed Methodology"
            title="Structured Project Execution Approach"
            description="Our proposed five-stage engineering lifecycle guides projects from initial process audit through Factory Acceptance Testing and on-site commissioning."
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {PROPOSED_WORKFLOW.map((stage) => (
              <div
                key={stage.step}
                className="relative flex flex-col rounded-lg border border-[#64748C]/25 bg-white p-6 shadow-sm"
              >
                <span className="font-mono text-2xl font-extrabold text-[#0977D2]">
                  {stage.step}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#071429]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#64748C] flex-1">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/solutions#workflow"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#071429] hover:text-[#0977D2] transition-colors"
            >
              Inspect Detailed Engineering Workflow
              <ArrowRight className="h-4 w-4 text-[#0FA5E9]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. CONTACT / CONSULTATION CTA */}
      <CTABanner />
    </>
  );
}
