import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, Phone, Building2, Clock } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { COMPANY_INFO } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact AURONEX INDIA GCC PRIVATE LIMITED for industrial automation, PLC/SCADA engineering, control panels, and smart manufacturing enquiries.",
};

export default function ContactPage() {
  return (
    <>
      {/* Contact Hero */}
      <section className="relative overflow-hidden bg-[#071429] bg-engineering-grid text-white py-14 sm:py-20 border-b border-[#0977D2]/30">
        <div
          aria-hidden="true"
          className="absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#0977D2]/25 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#0FA5E9]/35 bg-[#071429]/80 px-3.5 py-1">
              <span className="h-2 w-2 rounded-full bg-[#0FA5E9]" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0FA5E9]">
                Business Enquiries
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Connect With AURONEX Engineering
            </h1>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
              Share your automation objectives, control system requirements,
              or plant digitalization scope. Our team will review your enquiry
              and respond with next steps.
            </p>
          </div>
        </div>
      </section>

      {/* Form + Verified Contact Details */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Info Column */}
            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-lg border border-[#0FA5E9]/40 bg-gradient-to-br from-[#071429] via-[#071429] to-[#0977D2]/40 bg-[#071429] p-7 text-white shadow-xl shadow-[#0977D2]/20 space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0FA5E9]">
                    Official Contact
                  </span>
                  <h2 className="mt-1.5 text-xl font-bold text-white">
                    {COMPANY_INFO.legalName}
                  </h2>
                </div>

                <div className="space-y-4 pt-2 border-t border-[#64748C]/30 text-sm">
                  <div className="flex items-start gap-3.5">
                    <Phone
                      className="h-5 w-5 text-[#0FA5E9] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-white/65">
                        WhatsApp / Direct Line
                      </p>
                      <a
                        href={COMPANY_INFO.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block font-semibold text-white hover:text-[#0FA5E9] transition-colors"
                      >
                        {COMPANY_INFO.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail
                      className="h-5 w-5 text-[#0FA5E9] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-white/65">
                        Official Business Emails
                      </p>
                      <div className="mt-1 space-y-1">
                        {COMPANY_INFO.emails.map((emailAddress) => (
                          <a
                            key={emailAddress}
                            href={`mailto:${emailAddress}`}
                            className="block font-semibold text-white hover:text-[#0FA5E9] transition-colors break-all"
                          >
                            {emailAddress}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Building2
                      className="h-5 w-5 text-[#0FA5E9] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-white/65">
                        Corporate Entity
                      </p>
                      <p className="mt-0.5 text-white/85">
                        {COMPANY_INFO.legalName}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock
                      className="h-5 w-5 text-[#0FA5E9] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-white/65">
                        Enquiry Scope
                      </p>
                      <p className="mt-0.5 text-white/80 leading-relaxed">
                        PLC/SCADA automation, HMI consoles, IIoT gateways,
                        robotics integration, MES, and custom control panels.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form Column */}
            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="rounded-lg border border-[#64748C]/25 bg-white p-8 text-sm text-[#64748C]">
                    Loading enquiry form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
