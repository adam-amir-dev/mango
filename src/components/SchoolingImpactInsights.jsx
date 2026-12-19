import React from "react";

export default function SchoolingImpactInsights({
  headingTop = "Proven insights,",
  headingBottom = "real student impact",
  subtitle = "Transform raw academic data into measurable student success with intelligent schooling software.",
  // Prop hooks to customize images/avatars:
  studentAvatarUrl1 = "", // Ava Chen
  studentAvatarUrl2 = "", // Dimitri Mesin
  onCardClick,
}) {
  return (
    <section className="w-full bg-[#f4f4f2] py-16 font-sans text-neutral-900 antialiased sm:py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {/* Header Block */}
        <div className="text-center">
          <h2 className="font-serif text-4xl font-medium tracking-tight text-neutral-900 sm:text-5xl md:text-[52px] md:leading-[1.1]">
            {headingTop}
            <span className="block font-normal text-neutral-500">
              {headingBottom}
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-neutral-500">
            {subtitle}
          </p>
        </div>

        {/* Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          
          {/* Card 1: 50,000+ Students Metric Card */}
          <div className="relative flex h-[280px] flex-col justify-between overflow-hidden rounded-2xl bg-[#e6ebca] p-6 shadow-xs">
            <div>
              <div className="font-serif text-[42px] font-medium leading-none tracking-tight text-[#3d4223]">
                50,000+
              </div>
              <p className="mt-1 text-xs font-medium text-[#5c6336]">
                active students supported monthly
              </p>
            </div>
            {/* Academic growth / graduation cap graphic placeholder */}
            <div className="absolute right-0 bottom-0 h-[70%] w-[60%] opacity-90">
              <svg
                viewBox="0 0 200 200"
                className="h-full w-full object-contain text-[#3d4223]/25"
                fill="currentColor"
                aria-hidden="true"
              >
                {/* Stylized graduating/rising student graphic */}
                <path d="M100 30L25 70L100 110L175 70Z" />
                <path d="M50 83v40c0 25 22 45 50 45s50-20 50-45v-40" />
                <path d="M155 75v60c0 5 4 10 8 10s8-5 8-10v-60" />
              </svg>
            </div>
            <div className="z-10 flex items-center justify-between">
              {/* Institution Logo */}
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#3d4223]">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z" />
                  <path d="M3.5 12.06v5.44L12 22l8.5-4.5v-5.44L12 16.5l-8.5-4.44z" />
                </svg>
                <span>CUSHMAN ACADEMY</span>
              </div>
              <button
                type="button"
                aria-label="View metric details"
                onClick={() => onCardClick?.("metric")}
                className="flex h-6 w-6 items-center justify-center rounded-full bg-[#3d4223]/10 text-[#3d4223] transition hover:bg-[#3d4223]/20"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.97H3.75A.75.75 0 013 10z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>

          {/* Card 2: Student / Educator Portrait Testimonial 1 */}
          <div className="relative flex h-[280px] flex-col justify-end overflow-hidden rounded-2xl bg-[#dcd7d0] shadow-xs">
            {studentAvatarUrl1 ? (
              <img
                src={studentAvatarUrl1}
                alt="Ava Chen"
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/10 to-transparent">
                {/* Fallback portrait vector / silhouette */}
                <div className="absolute inset-0 flex items-center justify-center bg-[#dbd4c9]">
                  <svg className="h-48 w-48 text-neutral-400/50" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
                {/* Dark overlay for bottom text */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-transparent to-transparent" />
              </div>
            )}
            <div className="relative z-10 p-5 text-white">
              <div className="text-sm font-semibold tracking-tight">Ava Chen</div>
              <div className="text-[10px] text-white/75">
                Senior Student Advisor, EduTech Labs
              </div>
            </div>
          </div>

          {/* Card 3: School Board / Partner Quote Card */}
          <div className="flex h-[280px] flex-col justify-between rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-xs">
            <p className="font-sans text-[13px] leading-relaxed text-neutral-600 sm:text-sm">
              &ldquo;Thrilled to be on the School Advisory Board. It&apos;s not just about efficiency gains: it&apos;s about augmenting student potential, scaling individualized teacher attention, and unlocking new ways of learning.&rdquo;
            </p>
            <div className="flex items-center gap-2 border-t border-neutral-100 pt-3">
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-900 text-white font-serif text-[9px] font-bold">
                P
              </div>
              <span className="text-[11px] font-bold tracking-wider text-neutral-800">
                PGIM EDUCATION
              </span>
            </div>
          </div>

          {/* Card 4: Educator Portrait Testimonial 2 */}
          <div className="relative flex h-[280px] flex-col justify-end overflow-hidden rounded-2xl bg-[#d8d3cc] shadow-xs">
            {studentAvatarUrl2 ? (
              <img
                src={studentAvatarUrl2}
                alt="Dimitri Mesin"
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/10 to-transparent">
                <div className="absolute inset-0 flex items-center justify-center bg-[#ded8cf]">
                  <svg className="h-48 w-48 text-neutral-400/50" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-transparent to-transparent" />
              </div>
            )}
            <div className="relative z-10 p-5 text-white">
              <div className="text-sm font-semibold tracking-tight">Dimitri Mesin</div>
              <div className="text-[10px] text-white/75">
                Founder, Academic Lead
              </div>
            </div>
          </div>

          {/* Card 5: Core Tech Team / School Impact Quote */}
          <div className="flex h-[280px] flex-col justify-between rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-xs">
            <p className="font-sans text-[13px] leading-relaxed text-neutral-600 sm:text-sm">
              &ldquo;Our curriculum teams have cracked the code of using the software as an agentic partner in our day-to-day lessons, transforming how students study, collaborate, and grow as young thinkers.&rdquo;
            </p>
            <div className="flex items-center gap-2 border-t border-neutral-100 pt-3 text-neutral-800 text-[11px] font-bold tracking-wider">
              <span>&lt;epam edu&gt;</span>
            </div>
          </div>

          {/* Card 6: Accredited / Compliant Feature Card */}
          <div className="relative flex h-[280px] flex-col justify-between overflow-hidden rounded-2xl bg-[#3f4738] p-6 text-white shadow-xs">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_75%,#7c8855_0%,#3f4738_68%,#20261b_100%)] opacity-90" />
            
            <div className="relative z-10">
              <div className="font-serif text-3xl font-medium tracking-tight text-[#e6ebca]">
                Compliant
              </div>
              <p className="mt-2 text-xs leading-relaxed text-white/75 max-w-[190px]">
                FERPA, COPPA, and state-certified curriculum standards at scale.
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-1 text-[10px] font-bold tracking-widest text-[#e6ebca]">
                <span>ULTA EDUCATION</span>
              </div>
              <button
                type="button"
                aria-label="View compliance standards"
                onClick={() => onCardClick?.("compliance")}
                className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.97H3.75A.75.75 0 013 10z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}