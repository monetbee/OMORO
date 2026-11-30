"use client";

import type { FormEvent } from "react";
import { services } from "@/data/services";

export function ContactForm({ selectedServiceSlug }: { selectedServiceSlug?: string }) {
  const selectedService = services.find((service) => service.slug === selectedServiceSlug);

  const submitInquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const service = String(data.get("service") ?? "");
    const overview = String(data.get("overview") ?? "");
    const complimentary = data.get("complimentary") === "on";
    const subject = `OMORO WEB inquiry${service ? ` — ${service}` : ""}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Service: ${service || "Not selected"}`,
      `Complimentary concept: ${complimentary ? "Yes" : "No"}`,
      "",
      "Project overview:",
      overview,
    ].join("\n");
    window.location.href = `mailto:omoro.group@outlook.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <main className="mx-auto max-w-[900px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-[32px] border border-black/10 bg-[#f8f6f3] p-6 sm:p-8 lg:p-10">
        <div className="mb-8">
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-black/45">CONTACT</p>
          <h1 className="mt-3 text-4xl font-black uppercase tracking-[-0.08em] text-black sm:text-6xl">LET&apos;S TALK.</h1>
        </div>

        <form className="space-y-6" onSubmit={submitInquiry}>
          <div className="grid gap-6 md:grid-cols-2">
            <label className="block text-sm text-black/70">
              <span className="mb-2 block text-[10px] font-medium uppercase tracking-[0.2em] text-black/45">Name</span>
              <input name="name" required className="w-full border border-black/10 bg-white px-4 py-3 outline-none transition focus:border-black" type="text" placeholder="Your name" />
            </label>
            <label className="block text-sm text-black/70">
              <span className="mb-2 block text-[10px] font-medium uppercase tracking-[0.2em] text-black/45">Email</span>
              <input name="email" required className="w-full border border-black/10 bg-white px-4 py-3 outline-none transition focus:border-black" type="email" placeholder="name@example.com" />
            </label>
            <label className="block text-sm text-black/70 md:col-span-2">
              <span className="mb-2 block text-[10px] font-medium uppercase tracking-[0.2em] text-black/45">Service</span>
              <select name="service" className="w-full border border-black/10 bg-white px-4 py-3 outline-none transition focus:border-black" defaultValue={selectedService?.slug ?? ""}>
                <option value="">Select a service</option>
                {services.map((service) => (
                  <option key={service.slug} value={service.slug}>
                    {service.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm text-black/70 md:col-span-2">
              <span className="mb-2 block text-[10px] font-medium uppercase tracking-[0.2em] text-black/45">Project Overview</span>
              <textarea name="overview" required className="min-h-[160px] w-full border border-black/10 bg-white px-4 py-3 outline-none transition focus:border-black" placeholder="Tell us about your project" />
            </label>
          </div>

          <label className="flex items-start gap-3 text-sm text-black/70">
            <input name="complimentary" type="checkbox" className="mt-1 h-4 w-4 accent-black" />
            <span>I am interested in a complimentary concept proposal.</span>
          </label>

          <div className="flex items-center justify-between gap-4">
            <a href="mailto:omoro.group@outlook.com" className="text-xs uppercase tracking-[0.16em] text-black/55 underline underline-offset-4">
              omoro.group@outlook.com
            </a>
            <button
              type="submit"
              className="inline-flex items-center justify-center border border-black bg-black px-5 py-3 text-[10px] font-medium uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-black"
            >
              SEND MESSAGE
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
