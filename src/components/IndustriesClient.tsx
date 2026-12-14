"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  ChevronUp,
  ArrowRight,
  AlertCircle,
  Cpu,
  Wrench,
  TrendingUp,
} from "lucide-react";
import { INDUSTRIES_DATA, IndustryItem } from "@/data/siteData";

export default function IndustriesClient() {
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>(
    {}
  );

  const toggleExpand = (id: string) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="space-y-10">
      {/* Industry Cards Grid */}
      <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 lg:grid-cols-3">
        {INDUSTRIES_DATA.map((industry: IndustryItem) => {
          const isExpanded = Boolean(expandedCards[industry.id]);
          return (
            <article
              key={industry.id}
              id={industry.id}
              className={`flex flex-col overflow-hidden rounded-lg border bg-white shadow-sm transition-all duration-200 ${
                isExpanded
                  ? "border-[#0977D2] ring-1 ring-[#0FA5E9]/50 shadow-md shadow-[#0977D2]/10"
                  : "border-[#64748C]/25 hover:border-[#0977D2]/70"
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#071429]">
                <Image
                  src={industry.image}
                  alt={industry.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 rounded bg-[#071429]/90 px-2.5 py-1 font-mono text-xs font-bold text-[#0FA5E9] ring-1 ring-[#0FA5E9]/30 backdrop-blur-sm">
                  {industry.code}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h2 className="min-h-[3.5rem] text-xl font-bold leading-snug text-[#071429]">
                  {industry.title}
                </h2>
                <p className="mt-2 min-h-[4.5rem] text-sm leading-relaxed text-[#64748C]">
                  {industry.shortDescription}
                </p>

                {isExpanded && (
                  <div className="mt-4 rounded-md border border-[#0977D2]/20 bg-[#0977D2]/5 p-3.5 text-xs space-y-2">
                    <p className="font-bold uppercase tracking-wider text-[#071429]">
                      Key Engineering Focus
                    </p>
                    <ul className="space-y-1 text-[#071429]/85">
                      {industry.engineeringSolutions.slice(0, 2).map((sol) => (
                        <li key={sol} className="flex gap-1.5">
                          <span className="text-[#0977D2] font-bold">&bull;</span>
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={`#${industry.id}-detail`}
                      className="inline-block pt-1 font-bold text-[#0977D2] hover:text-[#0FA5E9] hover:underline"
                    >
                      View Full Sector Profile &darr;
                    </a>
                  </div>
                )}

                <div className="mt-6 flex items-center justify-between gap-3 pt-4 border-t border-[#64748C]/20">
                  <button
                    type="button"
                    onClick={() => toggleExpand(industry.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0977D2] hover:text-[#071429] transition-colors"
                  >
                    {isExpanded ? "Hide Details" : "Explore Industry"}
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>

                  <Link
                    href={`/contact?industry=${encodeURIComponent(
                      industry.title
                    )}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#071429] hover:text-[#0977D2] transition-colors"
                  >
                    Enquire
                    <ArrowRight className="h-3.5 w-3.5 text-[#0FA5E9]" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Detailed Sector Breakdown */}
      <div className="space-y-8 pt-6">
        <div className="border-b border-[#64748C]/25 pb-4">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0977D2]">
            Detailed Sector Profiles
          </span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#071429]">
            Proposed Industry Automation Architectures
          </h2>
        </div>

        <div className="space-y-8">
          {INDUSTRIES_DATA.map((industry) => (
            <section
              key={`${industry.id}-detail`}
              id={`${industry.id}-detail`}
              className="scroll-mt-24 rounded-lg border border-[#64748C]/25 bg-white p-6 sm:p-8 shadow-sm"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-[#64748C]/20">
                <div className="space-y-2 max-w-3xl">
                  <div className="flex items-center gap-3">
                    <span className="rounded bg-[#071429] px-2.5 py-1 font-mono text-xs font-bold text-[#0FA5E9]">
                      {industry.code}
                    </span>
                    <h3 className="text-2xl font-bold text-[#071429]">
                      {industry.title}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed text-[#64748C]">
                    {industry.overview}
                  </p>
                </div>

                <Link
                  href={`/contact?industry=${encodeURIComponent(
                    industry.title
                  )}`}
                  className="inline-flex items-center justify-center gap-2 rounded bg-gradient-to-r from-[#0977D2] via-[#0FA5E9] to-[#0977D2] bg-[length:200%_100%] bg-left px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-sm shadow-[#0977D2]/25 transition-all duration-300 hover:bg-right shrink-0 self-start"
                >
                  Discuss {industry.title.split(" ")[0]} Automation
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#071429]">
                    <AlertCircle className="h-4 w-4 text-[#0977D2]" aria-hidden="true" />
                    Operational Challenges
                  </div>
                  <ul className="space-y-2 text-sm text-[#64748C]">
                    {industry.challenges.map((item) => (
                      <li key={item} className="leading-snug flex gap-2">
                        <span className="text-[#0FA5E9] font-bold">&bull;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#071429]">
                    <Cpu className="h-4 w-4 text-[#0977D2]" aria-hidden="true" />
                    Automation Applications
                  </div>
                  <ul className="space-y-2 text-sm text-[#64748C]">
                    {industry.applications.map((item) => (
                      <li key={item} className="leading-snug flex gap-2">
                        <span className="text-[#0FA5E9] font-bold">&bull;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#071429]">
                    <Wrench className="h-4 w-4 text-[#0977D2]" aria-hidden="true" />
                    Engineering Solutions
                  </div>
                  <ul className="space-y-2 text-sm text-[#64748C]">
                    {industry.engineeringSolutions.map((item) => (
                      <li key={item} className="leading-snug flex gap-2">
                        <span className="text-[#0FA5E9] font-bold">&bull;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#071429]">
                    <TrendingUp className="h-4 w-4 text-[#0977D2]" aria-hidden="true" />
                    Operational Benefits
                  </div>
                  <ul className="space-y-2 text-sm text-[#64748C]">
                    {industry.operationalBenefits.map((item) => (
                      <li key={item} className="leading-snug flex gap-2">
                        <span className="text-[#0FA5E9] font-bold">&bull;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
