import React from "react";

const NAV_LINKS = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT US", href: "#about" },
  { label: "COURSES", href: "#courses" },
  { label: "BLOG", href: "#blog" },
  { label: "PORTAL", href: "#portal" },
];

export default function MangoSchoolHero({
  brandName = "mango",
  onLogin,
  onSignUp,
  onExploreCourses,
  onPlayVideo,
  tutorImageLeft = "",
  studentImageCenter = "",
  tutorImageRight = "",
  floatingTutorLeft = "",
  floatingStudentRight = "",
  reviewAvatars = [],
}) {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#f5f5f3] font-sans text-neutral-950 antialiased">
      {/* Subtle Grid Background */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.04)_1px,transparent_1px)] bg-[size:64px_64px]"
        aria-hidden="true"
      />

      {/* Soft Tinted Grid Cells */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-[18%] top-[14%] h-16 w-16 rounded-md bg-black/[0.03]" />
        <div className="absolute right-[14%] top-[22%] h-16 w-16 rounded-md bg-black/[0.025]" />
        <div className="absolute left-[26%] bottom-[34%] h-16 w-16 rounded-md bg-black/[0.02]" />
        <div className="absolute right-[24%] bottom-[30%] h-16 w-16 rounded-md bg-black/[0.03]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-5 pb-14 sm:px-8">
        {/* Center Hero Block */}
        <div className="relative mx-auto mt-14 max-w-4xl text-center sm:mt-16">
          {/* Floating Left Stat Card + Avatar */}
          <div className="pointer-events-none hidden flex-col items-start gap-2.5 lg:flex lg:absolute lg:-left-10 lg:top-24">
            <div className="flex items-center gap-2.5 rounded-xl border border-neutral-200/80 bg-white px-3.5 py-2.5 text-left shadow-sm">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-neutral-100 text-xs font-bold text-neutral-800">
                8
              </span>
              <div>
                <div className="text-xs font-bold text-neutral-900">100+</div>
                <div className="text-[10px] text-neutral-500">Exam Questions</div>
              </div>
            </div>
            <div className="ml-10 h-12 w-12 overflow-hidden rounded-lg border border-neutral-200 bg-neutral-200 shadow-sm">
              {floatingTutorLeft ? (
                <img
                  src={floatingTutorLeft}
                  alt="Tutor preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-neutral-400 to-neutral-700" />
              )}
            </div>
          </div>

          {/* Floating Right Stat Card + Avatar */}
          <div className="pointer-events-none hidden flex-col items-end gap-2.5 lg:flex lg:absolute lg:-right-10 lg:top-20">
            <div className="flex items-center gap-2.5 rounded-xl border border-neutral-200/80 bg-white px-3.5 py-2.5 text-left shadow-sm">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-neutral-100 text-[10px] font-bold text-neutral-800">
                ▶
              </span>
              <div>
                <div className="text-xs font-bold text-neutral-900">120+</div>
                <div className="text-[10px] text-neutral-500">
                  solutions
                </div>
              </div>
            </div>
            <div className="mr-10 h-12 w-12 overflow-hidden rounded-lg border border-neutral-200 bg-neutral-200 shadow-sm">
              {floatingStudentRight ? (
                <img
                  src={floatingStudentRight}
                  alt="Student preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-amber-200 to-neutral-600" />
              )}
            </div>
          </div>

          {/* Reviews Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200/80 bg-white/90 px-3 py-1 shadow-2xs">
            <div className="flex -space-x-1.5">
              {[0, 1, 2].map((idx) => (
                <span
                  key={idx}
                  className="h-4 w-4 overflow-hidden rounded-full border border-white bg-neutral-300"
                >
                  {reviewAvatars[idx] ? (
                    <img
                      src={reviewAvatars[idx]}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </span>
              ))}
            </div>
            <span className="text-[11px] font-medium text-neutral-700">
              125+ student serve
            </span>
          </div>

          {/* Headline */}
          <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight text-neutral-950 sm:text-6xl">
            Build Your
            <span className="block">Future Now.</span>
          </h1>

          {/* Subcopy */}
          <p className="mx-auto mt-4 max-w-lg text-xs leading-relaxed text-neutral-600 sm:text-sm">
            {brandName} gives students a complete learning experience that helps
            you gain real knowledge, master subjects, and succeed in school.
          </p>

          {/* Primary CTA */}
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={onExploreCourses}
              className="inline-flex items-center gap-3 rounded-full bg-neutral-950 py-1.5 pl-5 pr-1.5 text-[11px] font-semibold uppercase tracking-wider text-white shadow-sm transition hover:bg-neutral-800 cursor-pointer"
            >
              <span>EXPLORE UNIVERSITIES</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-neutral-950">
                →
              </span>
            </button>
          </div>
        </div>

        {/* Bottom 3-Card Media Strip */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 md:grid-cols-12">
          {/* Card 1 */}
          <article className="group relative h-[300px] overflow-hidden rounded-2xl bg-neutral-900 md:col-span-3">
            {tutorImageLeft ? (
              <img
                src={tutorImageLeft}
                alt="Tutor mentoring students"
                className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-b from-neutral-700 to-neutral-950" />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
            <div className="relative z-10 flex h-full flex-col justify-end p-5 text-white">
              <div className="text-sm font-semibold leading-snug">
                94% Academic Outcome
                <span className="block font-normal text-white/80">Success</span>
              </div>
            </div>
          </article>

          {/* Card 2 (Center Wide Feature) */}
          <article className="group relative h-[300px] overflow-hidden rounded-2xl bg-neutral-900 md:col-span-6">
            {studentImageCenter ? (
              <img
                src={studentImageCenter}
                alt="Student working on laptop"
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-tr from-neutral-900 via-neutral-700 to-amber-900/40" />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <div className="relative z-10 flex h-full items-end justify-between p-5 text-white">
              <div>
                <div className="text-sm font-semibold">Mark Jhongson</div>
                <div className="text-xs text-white/75">
                  Student Council Lead
                </div>
              </div>
              <button
                type="button"
                onClick={onPlayVideo}
                aria-label="Play student story video"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral-950 shadow-md transition hover:scale-105"
              >
                ▶
              </button>
            </div>
          </article>

          {/* Card 3 */}
          <article className="group relative h-[300px] overflow-hidden rounded-2xl bg-neutral-900 md:col-span-3">
            {tutorImageRight ? (
              <img
                src={tutorImageRight}
                alt="Experienced school tutor"
                className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-b from-neutral-600 to-neutral-950" />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
            <div className="relative z-10 flex h-full flex-col justify-end p-5 text-white">
              <div className="text-sm font-semibold leading-snug">
                100+
                <span className="block font-normal text-white/80">
                  Experienced tutors
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}