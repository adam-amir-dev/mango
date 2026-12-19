import React from "react";

const DEFAULT_FEATURES = [
  "Attendance & enrollment tracking",
  "Gradebook & term performance",
  "Fee collection & billing alerts",
  "Class & teacher comparisons",
];

export default function WhatHappensAfterSearch({
  headingTop = "What Happens",
  headingBottom = "After You Search",
  description = "Every student, class, or term lookup unlocks clear school insights designed to support learners and streamline daily operations.",
  ctaLabel = "Explore Records",
  onCtaClick,
  features = DEFAULT_FEATURES,
  backdropImageSrc = "",
  cardTitle = "School Overview",
  scoreLabel = "Attendance Rate",
  scoreValue = "94%",
  scoreSubtext = "School-wide attendance & engagement index",
  metrics = [
    { label: "Active Students", value: "1,240" },
    { label: "Avg. Grade", value: "84%" },
    { label: "On-Time Fees", value: "91%" },
    { label: "Classes Active", value: "38" },
  ],
}) {
  return (
    <section className="w-full bg-[#f4f4f2] py-16 font-sans text-neutral-900 antialiased sm:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Editorial Copy, CTA & Checklist */}
        <div className="lg:col-span-5">
          <h2 className="font-serif text-4xl font-medium tracking-tight text-neutral-900 sm:text-5xl sm:leading-[1.06]">
            {headingTop}
            <span className="block font-normal text-neutral-500">
              {headingBottom}
            </span>
          </h2>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-500">
            {description}
          </p>

          <div className="mt-6">
            <button
              type="button"
              onClick={onCtaClick}
              className="rounded-full bg-neutral-900 px-5 py-2.5 text-xs font-medium text-white shadow-[0_8px_20px_rgba(0,0,0,0.18)] transition hover:bg-neutral-800"
            >
              {ctaLabel}
            </button>
          </div>

          <ul className="mt-9 divide-y divide-neutral-200/90 border-t border-b border-neutral-200/90">
            {features.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 py-3.5 text-sm text-neutral-700"
              >
                <svg
                  className="h-4 w-4 shrink-0 text-neutral-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Visual Backdrop + Glassmorphic School Overview Card */}
        <div className="lg:col-span-7">
          <div className="relative flex min-h-[420px] w-full items-center justify-center overflow-hidden rounded-3xl bg-[#ebe8e2] p-6 sm:min-h-[500px] sm:p-10">
            {/* Optional Background Photo / Render */}
            {backdropImageSrc ? (
              <img
                src={backdropImageSrc}
                alt=""
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80"
              />
            ) : (
              <div
                className="pointer-events-none absolute inset-0"
                aria-hidden="true"
              >
                <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#f5b971_0%,#c97a3a_52%,#5c3a21_100%)] blur-xl sm:h-80 sm:w-80" />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#dfdbd3] to-transparent" />
              </div>
            )}

            {/* Glassmorphic Diagnostic Overlay Card */}
            <div className="relative z-10 w-full max-w-sm rounded-3xl border border-white/30 bg-neutral-900/55 p-6 text-white shadow-[0_24px_60px_rgba(0,0,0,0.28)] backdrop-blur-xl">
              <div className="text-xs font-medium text-white/75">
                {cardTitle}
              </div>

              {/* Arc Gauge */}
              <div className="relative mx-auto mt-4 flex w-56 flex-col items-center">
                <svg
                  viewBox="0 0 220 115"
                  className="h-auto w-full overflow-visible"
                  aria-hidden="true"
                >
                  <path
                    d="M 20 105 A 90 90 0 0 1 200 105"
                    fill="none"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 20 105 A 90 90 0 0 1 178 46"
                    fill="none"
                    stroke="url(#schoolGaugeGrad)"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient
                      id="schoolGaugeGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#94a3b8" />
                      <stop offset="55%" stopColor="#f5b971" />
                      <stop offset="100%" stopColor="#fb923c" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="-mt-14 text-center">
                  <div className="text-3xl font-semibold tracking-tight text-white">
                    {scoreValue}
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-amber-200/90">
                    {scoreLabel}
                  </div>
                  <div className="mt-0.5 text-[10px] text-white/60">
                    {scoreSubtext}
                  </div>
                </div>
              </div>

              {/* Bottom 2x2 Metrics Grid */}
              <div className="mt-7 grid grid-cols-2 gap-3 border-t border-white/15 pt-4">
                {metrics.slice(0, 4).map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl bg-white/5 px-3 py-2"
                  >
                    <div className="text-sm font-semibold text-white">
                      {metric.value}
                    </div>
                    <div className="text-[10px] text-white/60">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}