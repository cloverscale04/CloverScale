"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Check, Loader2, Send } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import {
  BUDGET_OPTIONS,
  REFERRAL_OPTIONS,
  TIMELINE_OPTIONS,
} from "@/data/contact";
import { SERVICES_LIST } from "@/data/navigation";
import { submitLead } from "@/lib/leadsApi";
import { cn } from "@/lib/utils";

const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(150, "Full name must be 150 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Email address must be 254 characters or fewer."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone or WhatsApp number.")
    .max(32, "Phone number must be 32 characters or fewer."),
  company: z
    .string()
    .trim()
    .max(150, "Company name must be 150 characters or fewer.")
    .optional(),
  services: z
    .array(z.string())
    .min(1, "Please select at least one service."),
  projectDescription: z
    .string()
    .trim()
    .min(15, "Please share at least a brief overview of your project.")
    .max(5000, "Project description must be 5,000 characters or fewer."),
  budget: z.string().min(1, "Please select an approximate budget."),
  timeline: z.string().min(1, "Please select an expected timeline."),
  referralSource: z.string().min(1, "Please let us know how you found us."),
  website: z.string().max(255).optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

interface SubmitFeedback {
  kind: "success" | "error";
  title: string;
  message: string;
}

const inputBaseClass =
  "w-full rounded-xl border border-white/12 bg-[#050706]/65 px-3.5 py-2.5 text-[13px] text-white placeholder:text-white/35 transition-colors focus:border-emerald-400/55 focus:outline-none focus:ring-2 focus:ring-emerald-400/15";

/**
 * Project Enquiry Form built with React Hook Form + Zod validation,
 * styled in CloverScale's obsidian & dark-emerald glass theme.
 */
export function ContactForm() {
  const [feedback, setFeedback] = useState<SubmitFeedback | null>(null);
  const [isPending, setIsPending] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      company: "",
      services: [],
      projectDescription: "",
      budget: "",
      timeline: "",
      referralSource: "",
      website: "",
    },
  });

  const selectedServices = useWatch({ control, name: "services" });

  const toggleService = (serviceTitle: string) => {
    const exists = selectedServices.includes(serviceTitle);
    const updated = exists
      ? selectedServices.filter((item) => item !== serviceTitle)
      : [...selectedServices, serviceTitle];
    setValue("services", updated, { shouldValidate: true });
    if (feedback) setFeedback(null);
  };

  const onSubmit = async (data: ContactFormValues) => {
    if (isPending) return;
    setIsPending(true);
    setFeedback(null);

    try {
      const result = await submitLead({
        ...data,
        website: data.website ?? "",
      });

      if (result.ok) {
        setFeedback({
          kind: "success",
          title: "Enquiry received — thank you!",
          message:
            "We have received your project details and our team will get back to you shortly.",
        });
        reset();
      } else {
        setFeedback({
          kind: "error",
          title: result.title,
          message: result.message,
        });
      }
    } finally {
      setIsPending(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="relative space-y-5 rounded-2xl border border-emerald-500/18 bg-[#071C13]/50 p-6 backdrop-blur-xl sm:p-8"
    >
      {/* Visually hidden honeypot field for basic anti-spam filtering */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] top-auto h-px w-px overflow-hidden opacity-0"
      >
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div>
        <h2 className="text-base font-medium tracking-tight text-white sm:text-lg">
          Project Enquiry
        </h2>
        <p className="mt-1 text-xs text-[#9fb3a7]">
          Share your requirements below and we&apos;ll prepare for a focused
          discovery conversation.
        </p>
      </div>

      {/* Name & Email */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.1em] text-[#c7d4cc]"
          >
            Full Name <span className="text-emerald-400">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="Your full name"
            {...register("fullName")}
            className={inputBaseClass}
          />
          {errors.fullName && (
            <p className="mt-1 text-[11px] text-rose-400">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.1em] text-[#c7d4cc]"
          >
            Email Address <span className="text-emerald-400">*</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@company.com"
            {...register("email")}
            className={inputBaseClass}
          />
          {errors.email && (
            <p className="mt-1 text-[11px] text-rose-400">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      {/* Phone & Company */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="phone"
            className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.1em] text-[#c7d4cc]"
          >
            Phone Number / WhatsApp <span className="text-emerald-400">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="+1 234 567 8900"
            {...register("phone")}
            className={inputBaseClass}
          />
          {errors.phone && (
            <p className="mt-1 text-[11px] text-rose-400">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="company"
            className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.1em] text-[#c7d4cc]"
          >
            Company / Brand Name{" "}
            <span className="text-[11px] normal-case tracking-normal text-white/45">
              (Optional)
            </span>
          </label>
          <input
            id="company"
            type="text"
            placeholder="Your brand or company"
            {...register("company")}
            className={inputBaseClass}
          />
        </div>
      </div>

      {/* Services Required (Multi-Select) */}
      <div>
        <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.1em] text-[#c7d4cc]">
          Services Required <span className="text-emerald-400">*</span>{" "}
          <span className="text-[11px] normal-case tracking-normal text-white/45">
            (Select one or more)
          </span>
        </span>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {SERVICES_LIST.filter((s) => !s.comingSoon).map((service) => {
            const isSelected = selectedServices.includes(service.title);
            return (
              <button
                key={service.title}
                type="button"
                aria-pressed={isSelected}
                onClick={() => toggleService(service.title)}
                className={cn(
                  "flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-[13px] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70",
                  isSelected
                    ? "border-emerald-400/60 bg-emerald-500/15 text-white"
                    : "border-white/10 bg-[#050706]/50 text-[#c7d4cc] hover:border-emerald-400/30 hover:bg-white/[0.04]",
                )}
              >
                <span className="font-normal">{service.title}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors",
                    isSelected
                      ? "border-emerald-400 bg-emerald-500 text-[#050706]"
                      : "border-white/20 bg-transparent",
                  )}
                >
                  {isSelected && <Check className="h-2.5 w-2.5 stroke-[2.5]" />}
                </span>
              </button>
            );
          })}
        </div>
        {errors.services && (
          <p className="mt-1 text-[11px] text-rose-400">
            {errors.services.message}
          </p>
        )}
      </div>

      {/* Project Description */}
      <div>
        <label
          htmlFor="projectDescription"
          className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.1em] text-[#c7d4cc]"
        >
          Project Description <span className="text-emerald-400">*</span>
        </label>
        <textarea
          id="projectDescription"
          rows={4}
          placeholder="Tell us about your goals, current challenges, and what you want to build or scale..."
          {...register("projectDescription")}
          className={cn(inputBaseClass, "min-h-[110px] resize-y")}
        />
        {errors.projectDescription && (
          <p className="mt-1 text-[11px] text-rose-400">
            {errors.projectDescription.message}
          </p>
        )}
      </div>

      {/* Budget, Timeline & Discovery Source */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="budget"
            className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.1em] text-[#c7d4cc]"
          >
            Approximate Budget <span className="text-emerald-400">*</span>
          </label>
          <select
            id="budget"
            {...register("budget")}
            className={cn(inputBaseClass, "cursor-pointer")}
          >
            <option value="" className="bg-[#071C13] text-white/60">
              Select budget
            </option>
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#071C13] text-white">
                {opt}
              </option>
            ))}
          </select>
          {errors.budget && (
            <p className="mt-1 text-[11px] text-rose-400">
              {errors.budget.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="timeline"
            className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.1em] text-[#c7d4cc]"
          >
            Expected Timeline <span className="text-emerald-400">*</span>
          </label>
          <select
            id="timeline"
            {...register("timeline")}
            className={cn(inputBaseClass, "cursor-pointer")}
          >
            <option value="" className="bg-[#071C13] text-white/60">
              Select timeline
            </option>
            {TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#071C13] text-white">
                {opt}
              </option>
            ))}
          </select>
          {errors.timeline && (
            <p className="mt-1 text-[11px] text-rose-400">
              {errors.timeline.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="referralSource"
            className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.1em] text-[#c7d4cc]"
          >
            How Did You Find Us? <span className="text-emerald-400">*</span>
          </label>
          <select
            id="referralSource"
            {...register("referralSource")}
            className={cn(inputBaseClass, "cursor-pointer")}
          >
            <option value="" className="bg-[#071C13] text-white/60">
              Select source
            </option>
            {REFERRAL_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#071C13] text-white">
                {opt}
              </option>
            ))}
          </select>
          {errors.referralSource && (
            <p className="mt-1 text-[11px] text-rose-400">
              {errors.referralSource.message}
            </p>
          )}
        </div>
      </div>

      {/* Accessible submission feedback (success / error) */}
      {feedback && (
        <div
          role={feedback.kind === "success" ? "status" : "alert"}
          aria-live={feedback.kind === "success" ? "polite" : "assertive"}
          className={cn(
            "flex items-start gap-3 rounded-xl border p-3.5 text-xs",
            feedback.kind === "success"
              ? "border-emerald-400/35 bg-emerald-500/10 text-emerald-100"
              : "border-rose-400/35 bg-rose-500/10 text-rose-100",
          )}
        >
          {feedback.kind === "success" ? (
            <Check
              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300"
              aria-hidden="true"
            />
          ) : (
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-rose-300"
              aria-hidden="true"
            />
          )}
          <div>
            <p className="font-medium text-white">{feedback.title}</p>
            <p
              className={cn(
                "mt-0.5 leading-relaxed",
                feedback.kind === "success"
                  ? "text-[#b2c4b9]"
                  : "text-rose-200/85",
              )}
            >
              {feedback.message}
            </p>
          </div>
        </div>
      )}

      {/* Submit */}
      <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
        <p className="text-[11px] text-[#8da195]">
          Required fields are marked with{" "}
          <span className="text-emerald-400">*</span>
        </p>

        <button
          type="submit"
          disabled={isSubmitting || isPending}
          aria-busy={isSubmitting || isPending}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-600 px-5 py-2.5 text-[13px] font-normal text-white shadow-[0_8px_24px_rgba(16,185,129,0.2)] transition-colors duration-200 hover:bg-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {isSubmitting || isPending ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Send Project Enquiry</span>
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
