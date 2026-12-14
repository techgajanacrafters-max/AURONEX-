"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { COMPANY_INFO, NAV_ITEMS } from "@/data/siteData";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#071429]/95 shadow-lg shadow-[#071429]/40 backdrop-blur-md border-b border-[#0FA5E9]/20"
          : "bg-[#071429] border-b border-[#64748C]/25"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Official AURONEX Logo */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:outline-none"
          aria-label="AURONEX INDIA GCC PRIVATE LIMITED Home"
        >
          <div className="relative h-[42px] w-[92px] sm:h-[46px] sm:w-[102px] overflow-hidden rounded bg-[#FFFFFF] px-1.5 py-1">
            <Image
              src={COMPANY_INFO.logoPath}
              alt="AURONEX INDIA GCC PRIVATE LIMITED Official Logo"
              fill
              sizes="102px"
              className="object-contain p-0.5"
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation (5 items) + CTA */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 lg:gap-2"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative px-3.5 py-2 text-sm font-semibold tracking-wide transition-colors duration-200 ${
                  active
                    ? "text-[#0FA5E9]"
                    : "text-white/90 hover:text-[#0FA5E9]"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3.5 -bottom-0.5 h-0.5 bg-gradient-to-r from-[#0977D2] to-[#0FA5E9]"
                  />
                )}
              </Link>
            );
          })}

          <Link
            href="/contact"
            className="ml-4 inline-flex items-center gap-2 rounded bg-gradient-to-r from-[#0977D2] via-[#0FA5E9] to-[#0977D2] bg-[length:200%_100%] bg-left px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#0977D2]/30 transition-all duration-300 hover:bg-right hover:shadow-lg hover:shadow-[#0FA5E9]/35"
          >
            Get in Touch
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex md:hidden items-center justify-center rounded p-2 text-white hover:bg-white/10 hover:text-[#0FA5E9] transition-colors"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden border-t border-[#64748C]/25 bg-[#071429] px-4 pb-6 pt-3"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between rounded px-3 py-3 text-base font-semibold transition-colors ${
                    active
                      ? "bg-[#0977D2]/20 text-[#0FA5E9] border-l-4 border-[#0FA5E9]"
                      : "text-white/90 hover:bg-white/5 hover:text-[#0FA5E9]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded bg-gradient-to-r from-[#0977D2] to-[#0FA5E9] px-5 py-3 text-sm font-semibold text-white transition-all hover:from-[#0FA5E9] hover:to-[#0977D2]"
            >
              Get in Touch
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
