"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Send, AlertTriangle, CheckCircle2, Loader2 } from "lucide-react";
import { INDUSTRIES_DATA, SOLUTIONS_DATA, COMPANY_INFO } from "@/data/siteData";

interface FormState {
  fullName: string;
  companyName: string;
  businessEmail: string;
  phoneNumber: string;
  industry: string;
  solution: string;
  message: string;
  website: string; // Honeypot
}

const INITIAL_STATE: FormState = {
  fullName: "",
  companyName: "",
  businessEmail: "",
  phoneNumber: "",
  industry: "",
  solution: "",
  message: "",
  website: "",
};

export default function ContactForm() {
  const searchParams = useSearchParams();
  const initialIndustry = searchParams.get("industry") ?? "";
  const initialSolution = searchParams.get("solution") ?? "";

  const [form, setForm] = useState<FormState>({
    ...INITIAL_STATE,
    industry: initialIndustry,
    solution: initialSolution,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error" | "unconfigured"
  >("idle");
  const [feedback, setFeedback] = useState<string>("");

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.fullName.trim()) nextErrors.fullName = "Full name is required.";
    if (!form.companyName.trim())
      nextErrors.companyName = "Company name is required.";
    if (!form.businessEmail.trim()) {
      nextErrors.businessEmail = "Business email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.businessEmail.trim())) {
      nextErrors.businessEmail = "Enter a valid business email address.";
    }
    if (!form.phoneNumber.trim()) {
      nextErrors.phoneNumber = "Phone number is required.";
    } else if (form.phoneNumber.replace(/\D/g, "").length < 8) {
      nextErrors.phoneNumber = "Enter a valid phone number (at least 8 digits).";
    }
    if (!form.industry.trim()) nextErrors.industry = "Please select an industry.";
    if (!form.solution.trim())
      nextErrors.solution = "Please select a service or solution.";
    if (!form.message.trim() || form.message.trim().length < 15) {
      nextErrors.message =
        "Please describe your project requirements (at least 15 characters).";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback("");

    if (!validate()) return;

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.ok && data.ok) {
        setStatus("success");
        setFeedback(
          data.message ||
            "Your business enquiry has been submitted successfully."
        );
        setForm(INITIAL_STATE);
      } else if (response.status === 503 && data.configured === false) {
        setStatus("unconfigured");
        setFeedback(data.error);
      } else {
        setStatus("error");
        setFeedback(
          data.error || "Unable to submit your enquiry. Please try again."
        );
      }
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while submitting your enquiry. Please try again or reach us directly via email."
      );
    }
  };

  const inputClass = (field: keyof FormState) =>
    `w-full rounded border bg-[#64748C]/5 px-3.5 py-2.5 text-sm text-[#071429] placeholder:text-[#64748C]/70 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0FA5E9] ${
      errors[field] ? "border-[#0977D2]" : "border-[#64748C]/35"
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg border border-[#64748C]/25 bg-white p-6 sm:p-8 shadow-sm space-y-5"
    >
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={handleChange}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-bold uppercase tracking-wider text-[#071429] mb-1.5"
          >
            Full Name <span className="text-[#0977D2]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            placeholder="e.g. Rajesh Kumar"
            value={form.fullName}
            onChange={handleChange}
            className={inputClass("fullName")}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs font-medium text-[#0977D2]">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="companyName"
            className="block text-xs font-bold uppercase tracking-wider text-[#071429] mb-1.5"
          >
            Company Name <span className="text-[#0977D2]">*</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            required
            placeholder="e.g. Precision Manufacturing Pvt. Ltd."
            value={form.companyName}
            onChange={handleChange}
            className={inputClass("companyName")}
          />
          {errors.companyName && (
            <p className="mt-1 text-xs font-medium text-[#0977D2]">
              {errors.companyName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="businessEmail"
            className="block text-xs font-bold uppercase tracking-wider text-[#071429] mb-1.5"
          >
            Business Email <span className="text-[#0977D2]">*</span>
          </label>
          <input
            id="businessEmail"
            name="businessEmail"
            type="email"
            required
            placeholder="name@company.com"
            value={form.businessEmail}
            onChange={handleChange}
            className={inputClass("businessEmail")}
          />
          {errors.businessEmail && (
            <p className="mt-1 text-xs font-medium text-[#0977D2]">
              {errors.businessEmail}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phoneNumber"
            className="block text-xs font-bold uppercase tracking-wider text-[#071429] mb-1.5"
          >
            Phone Number <span className="text-[#0977D2]">*</span>
          </label>
          <input
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            required
            placeholder="+91 98765 43210"
            value={form.phoneNumber}
            onChange={handleChange}
            className={inputClass("phoneNumber")}
          />
          {errors.phoneNumber && (
            <p className="mt-1 text-xs font-medium text-[#0977D2]">
              {errors.phoneNumber}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="industry"
            className="block text-xs font-bold uppercase tracking-wider text-[#071429] mb-1.5"
          >
            Industry <span className="text-[#0977D2]">*</span>
          </label>
          <select
            id="industry"
            name="industry"
            required
            value={form.industry}
            onChange={handleChange}
            className={inputClass("industry")}
          >
            <option value="">Select Industry Sector</option>
            {INDUSTRIES_DATA.map((ind) => (
              <option key={ind.id} value={ind.title}>
                {ind.title}
              </option>
            ))}
            <option value="Other Industrial Sector">
              Other Industrial Sector
            </option>
          </select>
          {errors.industry && (
            <p className="mt-1 text-xs font-medium text-[#0977D2]">
              {errors.industry}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="solution"
            className="block text-xs font-bold uppercase tracking-wider text-[#071429] mb-1.5"
          >
            Service / Solution Interested In{" "}
            <span className="text-[#0977D2]">*</span>
          </label>
          <select
            id="solution"
            name="solution"
            required
            value={form.solution}
            onChange={handleChange}
            className={inputClass("solution")}
          >
            <option value="">Select Solution</option>
            {SOLUTIONS_DATA.map((sol) => (
              <option key={sol.id} value={sol.title}>
                {sol.number}. {sol.title}
              </option>
            ))}
            <option value="General Automation Consultation">
              General Automation Consultation
            </option>
          </select>
          {errors.solution && (
            <p className="mt-1 text-xs font-medium text-[#0977D2]">
              {errors.solution}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-bold uppercase tracking-wider text-[#071429] mb-1.5"
        >
          Project Requirements / Message <span className="text-[#0977D2]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Outline your plant automation scope, PLC/SCADA requirements, control panel needs, or timeline..."
          value={form.message}
          onChange={handleChange}
          className={inputClass("message")}
        />
        {errors.message && (
          <p className="mt-1 text-xs font-medium text-[#0977D2]">
            {errors.message}
          </p>
        )}
      </div>

      {/* Feedback Banner */}
      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-md border border-[#0977D2]/30 bg-[#0977D2]/10 p-4 text-sm text-[#071429]"
        >
          <CheckCircle2
            className="h-5 w-5 text-[#0977D2] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p>{feedback}</p>
        </div>
      )}

      {(status === "error" || status === "unconfigured") && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-md border border-[#0977D2] bg-[#0977D2]/10 p-4 text-sm text-[#071429]"
        >
          <AlertTriangle
            className="h-5 w-5 text-[#0977D2] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <p className="font-semibold">
              {status === "unconfigured"
                ? "Server Enquiry Delivery Not Yet Configured"
                : "Submission Error"}
            </p>
            <p className="text-[#071429]/85">{feedback}</p>
            {status === "unconfigured" && (
              <p className="pt-1 text-xs font-medium text-[#071429]">
                Direct Email:{" "}
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-[#0977D2] underline"
                >
                  {COMPANY_INFO.email}
                </a>{" "}
                | WhatsApp:{" "}
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0977D2] underline"
                >
                  {COMPANY_INFO.phone}
                </a>
              </p>
            )}
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded bg-gradient-to-r from-[#0977D2] via-[#0FA5E9] to-[#0977D2] bg-[length:200%_100%] bg-left px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#0977D2]/30 transition-all duration-300 hover:bg-right hover:shadow-[#0FA5E9]/40 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Submitting Enquiry...
          </>
        ) : (
          <>
            Submit Enquiry
            <Send className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
