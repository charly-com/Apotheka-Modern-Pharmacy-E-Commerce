"use client";

import { useState } from "react";
import Link from "next/link";

export default function PrescriptionPage() {
  const [file, setFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-10 lg:py-24">
      <div className="grid gap-16 lg:grid-cols-2">
        {/* Left: editorial */}
        <div>
          <p className="spec-number text-ink/60">№ 004 — The Rx Service</p>
          <h1 className="mt-4 font-display text-6xl leading-[0.95] tracking-tight lg:text-8xl">
            Upload your <span className="serif-italic">script.</span>
          </h1>
          <p className="mt-8 max-w-md text-pretty text-base leading-relaxed text-ink/70">
            A licensed pharmacist verifies every prescription by hand. We handle
            the dispensing, the insurance claim, and the delivery — you handle
            getting better.
          </p>

          <div className="mt-12 space-y-6">
            {[
              {
                n: "01",
                t: "Upload the script",
                d: "A photo or PDF is perfect. We accept scripts from any registered Nigerian physician.",
              },
              {
                n: "02",
                t: "Pharmacist review",
                d: "Usually under 30 minutes. We'll call if we need to clarify anything with your doctor.",
              },
              {
                n: "03",
                t: "Dispense & deliver",
                d: "Sealed packaging at your door within 2 hours across Lagos — or same-day nationwide.",
              },
            ].map((step) => (
              <div
                key={step.n}
                className="flex gap-6 border-t border-ink/15 pt-6"
              >
                <span className="font-display text-4xl text-sage-700 tabular">
                  {step.n}
                </span>
                <div>
                  <h3 className="font-display text-xl">{step.t}</h3>
                  <p className="mt-1 text-sm text-ink/70">{step.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: form */}
        <div className="lg:pl-10">
          <div className="sticky top-32 bg-bone p-8 lg:p-10">
            {submitted ? (
              <div className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sage-700 text-3xl text-cream">
                  ✓
                </div>
                <h2 className="mt-6 font-display text-4xl">
                  Received, <span className="serif-italic">thank you.</span>
                </h2>
                <p className="mt-4 text-pretty text-sm text-ink/70">
                  A pharmacist is reviewing your prescription. Expect a call or
                  message within 30 minutes. Reference:{" "}
                  <span className="spec-number">APX-{Math.floor(Math.random() * 90000) + 10000}</span>
                </p>
                <Link
                  href="/products"
                  className="mt-8 inline-block bg-ink px-8 py-4 text-sm uppercase tracking-[0.2em] text-cream hover:bg-sage-700"
                >
                  Continue shopping →
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="font-display text-3xl">Your details</h2>
                  <p className="mt-1 text-xs text-ink/60">
                    All information is encrypted and HIPAA-equivalent.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="spec-number text-ink/60">Full name</span>
                    <input
                      type="text"
                      required
                      className="mt-2 w-full border-b border-ink/20 bg-transparent py-2 focus:border-sage-700 focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="spec-number text-ink/60">Phone</span>
                    <input
                      type="tel"
                      required
                      placeholder="+234"
                      className="mt-2 w-full border-b border-ink/20 bg-transparent py-2 focus:border-sage-700 focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="spec-number text-ink/60">Email</span>
                  <input
                    type="email"
                    required
                    className="mt-2 w-full border-b border-ink/20 bg-transparent py-2 focus:border-sage-700 focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="spec-number text-ink/60">Delivery address</span>
                  <input
                    type="text"
                    required
                    className="mt-2 w-full border-b border-ink/20 bg-transparent py-2 focus:border-sage-700 focus:outline-none"
                  />
                </label>

                {/* File upload */}
                <div>
                  <span className="spec-number text-ink/60">Your prescription</span>
                  <label className="mt-2 flex cursor-pointer flex-col items-center justify-center border-2 border-dashed border-ink/25 bg-cream/50 p-8 text-center hover:border-sage-700">
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      className="sr-only"
                      onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                    />
                    {file ? (
                      <>
                        <div className="font-display text-3xl text-sage-700">✓</div>
                        <p className="mt-2 text-sm font-medium">{file.name}</p>
                        <p className="mt-1 text-xs text-ink/60">
                          Tap to change
                        </p>
                      </>
                    ) : (
                      <>
                        <svg
                          width="32"
                          height="32"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.2"
                          className="text-ink/40"
                        >
                          <path d="M12 16V4M12 4l-4 4m4-4l4 4M4 20h16" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <p className="mt-3 text-sm">
                          Tap to upload — or drop a file here
                        </p>
                        <p className="mt-1 text-xs text-ink/60">
                          JPG, PNG, or PDF · up to 10MB
                        </p>
                      </>
                    )}
                  </label>
                </div>

                <label className="block">
                  <span className="spec-number text-ink/60">Notes for the pharmacist (optional)</span>
                  <textarea
                    rows={3}
                    className="mt-2 w-full border-b border-ink/20 bg-transparent py-2 focus:border-sage-700 focus:outline-none resize-none"
                    placeholder="Allergies, dosage questions, preferred time of delivery…"
                  />
                </label>

                <label className="flex items-start gap-2 text-xs text-ink/70">
                  <input type="checkbox" required className="mt-0.5 accent-sage-700" />
                  <span>
                    I confirm this prescription is genuine and issued to me. I
                    understand a pharmacist will verify before dispensing.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={!file}
                  className="w-full bg-ink py-4 text-sm uppercase tracking-[0.2em] text-cream hover:bg-sage-700 disabled:opacity-40"
                >
                  Submit prescription →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
