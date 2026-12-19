import React, { useState } from "react";

export default function UnderstandYourSchool({
  onSearch,
  onCompareRecords,
  indexedCount = "120,000+ student records indexed",
}) {
  const [query, setQuery] = useState("");
  const [database, setDatabase] = useState("Student Records");
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(query, database);
  };

  return (
    <section className="w-full bg-[#f4f4f2] font-sans antialiased">
      {/* Subtle Top Partner Logo Strip */}
      <div className="border-b border-neutral-200/70 bg-[#f6f6f4]">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-6 py-4 text-neutral-500 sm:justify-between">
          {/* Blossom */}
          <div className="flex items-center gap-1.5 text-xs font-semibold tracking-tight text-neutral-600">
            <svg
              className="h-4 w-4 text-neutral-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 3c2.5 3 2.5 15 0 18M3 12c3-2.5 15-2.5 18 0" />
            </svg>
            <span>Blossom</span>
          </div>

          {/* Proline */}
          <div className="flex items-center gap-1 text-xs font-semibold tracking-tight text-neutral-600">
            <svg
              className="h-3.5 w-3.5 text-neutral-500"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
            </svg>
            <span>Proline</span>
          </div>

          {/* luminous */}
          <div className="flex items-center gap-1.5 text-xs font-semibold tracking-tight text-neutral-600">
            <svg
              className="h-4 w-4 text-neutral-500"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 4l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" />
            </svg>
            <span>luminous</span>
          </div>

          {/* Homey */}
          <div className="flex items-center gap-1.5 text-xs font-semibold tracking-tight text-neutral-600">
            <svg
              className="h-4 w-4 text-neutral-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1v-9.5z"
              />
            </svg>
            <span>Homey</span>
          </div>

          {/* Faded Mindfulness */}
          <div className="hidden items-center gap-1.5 text-xs font-medium text-neutral-400/70 sm:flex">
            <span className="h-3.5 w-3.5 rounded-full border border-neutral-300 bg-gradient-to-tr from-neutral-200 to-white" />
            <span>Mindfulness</span>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="mx-auto max-w-4xl px-6 py-24 text-center sm:py-28">
        {/* Heading with subtle olive-to-charcoal gradient */}
        <h2 className="bg-gradient-to-r from-[#8f8d58] via-[#4a4f38] to-[#1f221b] bg-clip-text font-serif text-4xl font-medium tracking-tight text-transparent sm:text-5xl md:text-[56px] md:leading-[1.1]">
          Understand Your School
        </h2>

        {/* Subtext */}
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-neutral-500 sm:text-[15px]">
          Most schools run on scattered spreadsheets, paper records, and
          disconnected apps that make it hard to see the full picture. Mango
          brings everything together—helping you manage student records, track
          performance, and streamline daily operations from one place. School
          management shouldn&apos;t be confusing. It should be clear.
        </p>

        {/* Floating Search Card */}
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-12 w-full max-w-lg rounded-2xl border border-neutral-200/80 bg-white p-4 text-left shadow-[0_18px_45px_-12px_rgba(0,0,0,0.12)] sm:p-5"
        >
          {/* Top Input Row */}
          <div className="flex items-center justify-between gap-3">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for a student, class, or subject..."
              className="w-full bg-transparent text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none"
            />

            {/* Right circular accent indicator / submit button */}
            <button
              type="submit"
              aria-label="Search school records"
              className="relative flex h-6 w-10 shrink-0 items-center justify-end rounded-full bg-neutral-900/10 p-0.5 transition hover:bg-neutral-900/15"
            >
              <span className="h-5 w-5 rounded-full bg-[radial-gradient(circle_at_35%_35%,#f6e49c,#8f9a66_55%,#2b3024)] shadow-sm" />
            </button>
          </div>

          {/* Middle Metadata Row */}
          <div className="mt-4 flex items-center justify-between gap-3 text-[11px]">
            {/* Database Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="flex items-center gap-1.5 font-medium text-neutral-700 transition hover:text-neutral-950"
              >
                <svg
                  className="h-3.5 w-3.5 text-neutral-500"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="6" r="2.2" />
                  <circle cx="17.2" cy="9.5" r="2.2" />
                  <circle cx="15.2" cy="16" r="2.2" />
                  <circle cx="8.8" cy="16" r="2.2" />
                  <circle cx="6.8" cy="9.5" r="2.2" />
                </svg>
                <span>{database}</span>
                <svg
                  className="h-3 w-3 text-neutral-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>

              {menuOpen && (
                <div className="absolute left-0 top-6 z-20 w-44 rounded-lg border border-neutral-200 bg-white py-1 shadow-lg">
                  {[
                    "Student Records",
                    "Class Rosters",
                    "Curriculum & Subjects",
                  ].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        setDatabase(option);
                        setMenuOpen(false);
                      }}
                      className="block w-full px-3 py-1.5 text-left text-[11px] text-neutral-700 hover:bg-neutral-100"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <span className="text-neutral-400">{indexedCount}</span>
          </div>

          {/* Bottom Divider & Action Row */}
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-neutral-100 pt-3 text-[11px]">
            <span className="text-neutral-400">
              View grades, attendance, and class comparisons
            </span>

            <button
              type="button"
              onClick={onCompareRecords}
              className="flex shrink-0 items-center gap-1.5 font-medium text-neutral-700 transition hover:text-neutral-950"
            >
              <svg
                className="h-3.5 w-3.5 text-neutral-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <rect x="3" y="4" width="8" height="16" rx="1.5" />
                <rect x="13" y="4" width="8" height="16" rx="1.5" />
              </svg>
              <span>Compare classes</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}