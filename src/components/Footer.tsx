import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { COMPANY_INFO, NAV_ITEMS, SOLUTIONS_DATA } from "@/data/siteData";

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-gradient-to-b from-[#071429] via-[#071429] to-[#0977D2]/20 bg-[#071429] text-white border-t border-[#0FA5E9]/30">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <div className="relative h-[54px] w-[120px] overflow-hidden rounded bg-[#FFFFFF] px-2 py-1">
                <Image
                  src={COMPANY_INFO.logoPath}
                  alt="AURONEX INDIA GCC PRIVATE LIMITED Logo"
                  fill
                  sizes="120px"
                  className="object-contain p-0.5"
                />
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-white/75 max-w-sm">
              {COMPANY_INFO.legalName} delivers industrial automation, control
              engineering, and smart manufacturing solutions engineered for
              operational reliability and precision.
            </p>
            <div className="h-0.5 w-16 bg-gradient-to-r from-[#0977D2] to-[#0FA5E9]" />
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#0FA5E9] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/80 hover:text-[#0FA5E9] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#0FA5E9] mb-4">
              Core Solutions
            </h3>
            <ul className="space-y-2.5">
              {SOLUTIONS_DATA.slice(0, 6).map((sol) => (
                <li key={sol.id}>
                  <Link
                    href={`/solutions#${sol.id}`}
                    className="inline-flex items-center gap-1.5 text-sm text-white/80 hover:text-[#0FA5E9] transition-colors"
                  >
                    <span className="font-mono text-xs text-[#0FA5E9]">
                      {sol.number}
                    </span>
                    <span className="truncate">{sol.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Info */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#0FA5E9] mb-4">
              Business Enquiries
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-white/85 hover:text-[#0FA5E9] transition-colors"
              >
                <Phone
                  className="h-4 w-4 text-[#0FA5E9] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{COMPANY_INFO.phone}</span>
              </a>
              {COMPANY_INFO.emails.map((emailAddress) => (
                <a
                  key={emailAddress}
                  href={`mailto:${emailAddress}`}
                  className="flex items-start gap-3 text-white/85 hover:text-[#0FA5E9] transition-colors break-all"
                >
                  <Mail
                    className="h-4 w-4 text-[#0FA5E9] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{emailAddress}</span>
                </a>
              ))}
            </div>
            <Link
              href="/contact"
              className="mt-2 inline-flex items-center gap-2 rounded border border-[#0FA5E9]/70 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-all hover:bg-gradient-to-r hover:from-[#0977D2] hover:to-[#0FA5E9] hover:border-transparent"
            >
              Request Consultation
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 border-t border-[#64748C]/25 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748C]">
          <p>
            &copy; {currentYear} {COMPANY_INFO.legalName}. All rights reserved.
          </p>
          <p>
            Industrial Automation &amp; Intelligent Manufacturing Engineering
          </p>
        </div>
      </div>
    </footer>
  );
}
