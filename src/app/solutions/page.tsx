import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  TrendingUp,
  Workflow,
} from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import CTABanner from "@/components/CTABanner";
import { SOLUTIONS_DATA, PROPOSED_WORKFLOW } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Explore AURONEX INDIA GCC PRIVATE LIMITED industrial automation solutions: PLC Programming, SCADA Systems, HMI Development, Industrial IoT, Robotics, System Integration, MES, and Control Panel Engineering.",
};

export default function SolutionsPage() {
  return (
    <>
      {/* Solutions Hero */}
      <section className="relative overflow-hidden bg-[#071429] text-white py-14 sm:py-20 border-b border-[#0977D2]/30">
        <div className="absolute inset-0">
          <Image
            src="/images/solution-scada.jpg"
            alt="Industrial SCADA control room displays"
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
                Industrial Automation Solutions
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Comprehensive Control, Monitoring &amp; Smart Manufacturing
              Solutions
            </h1>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
              Structured engineering capabilities spanning deterministic PLC
              logic, supervisory SCADA, ergonomic HMI consoles, IIoT edge
              connectivity, robotics, MES digitalization, and custom control
              panels.
            </p>
          </div>

          {/* Quick Jump Index */}
          <div className="mt-10 pt-8 border-t border-[#64748C]/30">
            <p className="text-xs font-bold uppercase tracking-widest text-white/65 mb-4">
              Solution Index
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {SOLUTIONS_DATA.map((sol) => (
                <a
                  key={sol.id}
                  href={`#${sol.id}`}
                  className="group flex items-center gap-3 rounded border border-[#64748C]/35 bg-[#071429]/80 px-3.5 py-2.5 text-xs font-semibold text-white/90 transition-colors hover:border-[#0FA5E9] hover:text-[#0FA5E9]"
                >
                  <span className="font-mono text-xs font-bold text-[#0FA5E9]">
                    {sol.number}
                  </span>
                  <span className="truncate">{sol.title}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Alternating Solutions Sections (01 - 08) */}
      <div className="divide-y divide-[#64748C]/20">
        {SOLUTIONS_DATA.map((solution, index) => {
          const isEven = index % 2 === 1;
          return (
            <section
              key={solution.id}
              id={solution.id}
              className={`scroll-mt-24 py-16 sm:py-24 ${
                isEven ? "bg-[#64748C]/5" : "bg-white"
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Top Header + Image + Introduction */}
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
                  {/* Text Column */}
                  <div
                    className={`lg:col-span-6 space-y-5 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded bg-gradient-to-br from-[#071429] to-[#0977D2] font-mono text-sm font-extrabold text-white">
                        {solution.number}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0977D2]">
                        {solution.subtitle}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#071429]">
                      {solution.title}
                    </h2>

                    <p className="text-base leading-relaxed text-[#071429]/85">
                      {solution.introduction}
                    </p>

                    <div className="rounded-md border-l-4 border-[#0977D2] bg-[#0977D2]/5 p-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#071429] mb-1">
                        Technical Overview
                      </p>
                      <p className="text-sm leading-relaxed text-[#64748C]">
                        {solution.technicalOverview}
                      </p>
                    </div>

                    <div className="pt-2">
                      <Link
                        href={`/contact?solution=${encodeURIComponent(
                          solution.title
                        )}`}
                        className="inline-flex items-center gap-2 rounded bg-gradient-to-r from-[#0977D2] via-[#0FA5E9] to-[#0977D2] bg-[length:200%_100%] bg-left px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#0977D2]/25 transition-all duration-300 hover:bg-right"
                      >
                        Request {solution.title.split("&")[0].trim()} Consultation
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  {/* Image Column */}
                  <div
                    className={`lg:col-span-6 ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#64748C]/25 bg-[#071429] shadow-lg">
                      <Image
                        src={solution.image}
                        alt={solution.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <div className="absolute bottom-3 left-3 rounded bg-[#071429]/90 px-3 py-1 ring-1 ring-[#0FA5E9]/30 backdrop-blur-sm">
                        <span className="font-mono text-xs font-bold text-[#0FA5E9]">
                          SOL-{solution.number}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom 3-Column Technical Breakdown */}
                <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                  {/* Key Capabilities */}
                  <div className="rounded-lg border border-[#64748C]/25 bg-white p-6">
                    <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-[#64748C]/20">
                      <Cpu
                        className="h-4 w-4 text-[#0977D2]"
                        aria-hidden="true"
                      />
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#071429]">
                        Key Capabilities
                      </h3>
                    </div>
                    <ul className="space-y-2.5">
                      {solution.keyCapabilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#64748C]"
                        >
                          <CheckCircle2
                            className="h-4 w-4 text-[#0977D2] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Industrial Applications */}
                  <div className="rounded-lg border border-[#64748C]/25 bg-white p-6">
                    <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-[#64748C]/20">
                      <Layers
                        className="h-4 w-4 text-[#0977D2]"
                        aria-hidden="true"
                      />
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#071429]">
                        Industrial Applications
                      </h3>
                    </div>
                    <ul className="space-y-2.5">
                      {solution.industrialApplications.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#64748C]"
                        >
                          <span className="font-bold text-[#0FA5E9]">&bull;</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Operational Benefits */}
                  <div className="rounded-lg border border-[#64748C]/25 bg-white p-6">
                    <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-[#64748C]/20">
                      <TrendingUp
                        className="h-4 w-4 text-[#0977D2]"
                        aria-hidden="true"
                      />
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#071429]">
                        Operational Benefits
                      </h3>
                    </div>
                    <ul className="space-y-2.5">
                      {solution.operationalBenefits.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#64748C]"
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
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Proposed Automation Project Workflow */}
      <section
        id="workflow"
        className="scroll-mt-24 bg-[#071429] bg-engineering-grid py-16 sm:py-24 text-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeader
              eyebrow="Proposed Project Methodology"
              title="Automation Project Execution Workflow"
              description="Our proposed five-phase engineering methodology ensures every control system progresses systematically from requirement analysis to validated site handover."
              theme="dark"
            />
            <div className="inline-flex items-center gap-2 rounded border border-[#0FA5E9]/40 bg-[#071429] px-4 py-2 text-xs font-semibold text-white/85 shrink-0 self-start md:self-auto">
              <Workflow className="h-4 w-4 text-[#0FA5E9]" aria-hidden="true" />
              Proposed 5-Stage Lifecycle
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
            {PROPOSED_WORKFLOW.map((stage) => (
              <div
                key={stage.step}
                className="flex flex-col rounded-lg border border-[#64748C]/35 bg-[#071429]/90 p-6 transition-colors hover:border-[#0FA5E9]/70"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-2xl font-extrabold text-[#0FA5E9]">
                    {stage.step}
                  </span>
                  <span className="h-1.5 w-8 rounded-full bg-gradient-to-r from-[#0977D2] to-[#0FA5E9]" />
                </div>
                <h3 className="text-lg font-bold text-white">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75 flex-1">
                  {stage.description}
                </p>
                <div className="mt-5 pt-4 border-t border-[#64748C]/25">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#0FA5E9] mb-2">
                    Key Deliverables
                  </p>
                  <ul className="space-y-1.5 text-xs text-white/80">
                    {stage.deliverables.map((del) => (
                      <li key={del} className="flex items-start gap-1.5">
                        <span className="text-[#0FA5E9]">&rsaquo;</span>
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        eyebrow="Project Enquiry"
        title="Need a Tailored Automation Architecture?"
        description="Share your machine specifications, I/O counts, or plant digitalization goals with AURONEX INDIA GCC PRIVATE LIMITED."
        primaryLabel="Submit Project Enquiry"
        primaryHref="/contact"
        secondaryLabel="Explore Target Industries"
        secondaryHref="/industries"
      />
    </>
  );
}
