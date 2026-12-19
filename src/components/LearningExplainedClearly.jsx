import React from "react";

export default function LearningExplainedClearly({
  headingTop = "Learning,",
  headingBottom = "Explained Clearly",
  paragraphOne = "Syllabi and lecture notes can be overwhelming. Our platform turns dense coursework into clear, practical study insights you can actually use.",
  paragraphTwo = "Understand how study habits affect your focus, mastery, exam readiness, and long-term retention — without needing a textbook marathon.",
  ctaLabel = "See How It Works",
  onCtaClick,
  mediaImageSrc = "",
  scoreValue = "78%",
  scoreLabel = "Weekly Mastery Score",
}) {
  const ticks = Array.from({ length: 36 }, (_, index) => index);

  return (
    <section className="w-full bg-[#f4f4f2] py-16 font-sans text-neutral-900 antialiased sm:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Editorial Copy & Pill CTA */}
        <div className="lg:col-span-5">
          <h2 className="font-serif text-4xl font-medium tracking-tight text-neutral-900 sm:text-5xl sm:leading-[1.06]">
            {headingTop}
            <span className="block font-normal text-neutral-500">
              {headingBottom}
            </span>
          </h2>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-neutral-500">
            {paragraphOne}
          </p>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-500">
            {paragraphTwo}
          </p>

          <div className="mt-7">
            <button
              type="button"
              onClick={onCtaClick}
              className="rounded-full bg-neutral-900 px-5 py-2.5 text-xs font-medium text-white shadow-[0_8px_20px_rgba(0,0,0,0.18)] transition hover:bg-neutral-800"
            >
              {ctaLabel}
            </button>
          </div>
        </div>

        {/* Right Column: Visual Backdrop + Radial Tick Mastery Badge */}
        <div className="lg:col-span-7">
          <div className="relative min-h-[380px] w-full overflow-hidden rounded-3xl bg-[#181510] shadow-sm sm:min-h-[460px]">
            {/* Golden dusk atmospheric backdrop or optional student photo */}
            {mediaImageSrc ? (
              <img
                src={mediaImageSrc}
                alt="Student studying in warm evening light"
                className="h-full w-full object-cover opacity-85"
              />
            ) : (
              <div
                className="pointer-events-none absolute inset-0"
                aria-hidden="true"
              >
                {/* Warm amber horizon */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_18%,rgba(235,176,78,0.85)_0%,rgba(138,94,36,0.45)_42%,rgba(17,15,12,0.98)_82%)]" />

                {/* Stylized student silhouette in profile */}
                <div className="absolute inset-y-0 right-0 w-[62%] bg-[radial-gradient(ellipse_at_70%_52%,rgba(10,9,8,0.96)_0%,rgba(10,9,8,0.72)_58%,transparent_85%)]" />
                <div
                  className="absolute bottom-0 right-[12%] h-[76%] w-[38%] bg-[#0c0a08]/95 blur-[2px]"
                  style={{
                    clipPath:
                      "polygon(35% 100%, 42% 68%, 55% 58%, 52% 40%, 66% 24%, 84% 26%, 94% 35%, 82% 44%, 76% 62%, 92% 100%)",
                  }}
                />

                {/* Soft glowing study card / leaf accent */}
                <div className="absolute left-[46%] top-[34%] h-14 w-10 -rotate-12 rounded-xl border border-amber-200/40 bg-gradient-to-br from-amber-200/70 to-emerald-600/50 shadow-[0_0_28px_rgba(245,185,113,0.45)]" />
              </div>
            )}

            {/* Radial Tick Ring Metric Badge */}
            <div className="absolute bottom-6 left-6 flex h-32 w-32 items-center justify-center rounded-full bg-neutral-900/55 backdrop-blur-md sm:bottom-8 sm:left-8 sm:h-36 sm:w-36">
              <svg
                viewBox="0 0 140 140"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                {ticks.map((tick) => {
                  const angle = tick * 10;
                  const isActive = tick <= 28;
                  return (
                    <line
                      key={tick}
                      x1="70"
                      y1="8"
                      x2="70"
                      y2={tick % 3 === 0 ? "18" : "14"}
                      stroke={
                        isActive
                          ? "rgba(247, 214, 146, 0.9)"
                          : "rgba(255, 255, 255, 0.2)"
                      }
                      strokeWidth={tick % 3 === 0 ? "2" : "1.3"}
                      strokeLinecap="round"
                      transform={`rotate(${angle} 70 70)`}
                    />
                  );
                })}
              </svg>

              <div className="relative z-10 px-3 text-center text-white">
                <div className="text-2xl font-semibold tracking-tight sm:text-[28px]">
                  {scoreValue}
                </div>
                <div className="mt-0.5 text-[9px] leading-tight text-white/75 sm:text-[10px]">
                  {scoreLabel}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}