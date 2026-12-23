import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";
import { COMPANY_INFO } from "@/data/siteData";

interface CTABannerProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function CTABanner({
  eyebrow = "Engineering Consultation",
  title = "Ready to Modernize Your Industrial Automation?",
  description = "Connect with AURONEX INDIA GCC PRIVATE LIMITED to discuss PLC/SCADA architecture, control panel engineering, or plant digitalization requirements.",
  primaryLabel = "Request a Consultation",
  primaryHref = "/contact",
  secondaryLabel = "Explore Our Solutions",
  secondaryHref = "/solutions",
}: CTABannerProps) {
  return (
    <section className="bg-[#071429] bg-gradient-to-br from-[#071429] via-[#071429] to-[#0977D2]/30 border-t border-[#0977D2]/25">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="rounded-lg border border-[#64748C]/35 ring-1 ring-[#0FA5E9]/15 bg-gradient-to-br from-[#071429] via-[#071429] to-[#0977D2]/15 p-8 sm:p-12 shadow-2xl shadow-[#071429]/60">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2.5">
                <span
                  className="h-0.5 w-6 bg-gradient-to-r from-[#0977D2] to-[#0FA5E9]"
                  aria-hidden="true"
                />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0FA5E9]">
                  {eyebrow}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {title}
              </h2>
              <p className="text-base text-white/80 max-w-2xl leading-relaxed">
                {description}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <Link
                href={primaryHref}
                className="inline-flex items-center justify-center gap-2 rounded bg-gradient-to-r from-[#0977D2] to-[#0FA5E9] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#0977D2]/25 transition-all duration-200 hover:from-[#0FA5E9] hover:to-[#0977D2] w-full sm:w-auto lg:w-full"
              >
                {primaryLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={secondaryHref}
                className="inline-flex items-center justify-center gap-2 rounded border border-[#64748C]/50 bg-[#071429]/50 px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:border-[#0FA5E9] hover:bg-[#0977D2]/10 hover:text-[#0FA5E9] w-full sm:w-auto lg:w-full"
              >
                {secondaryLabel}
              </Link>
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 pt-1 text-xs font-medium text-white/75 hover:text-[#0FA5E9] transition-colors"
              >
                <PhoneCall className="h-3.5 w-3.5 text-[#0FA5E9]" aria-hidden="true" />
                WhatsApp: {COMPANY_INFO.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
