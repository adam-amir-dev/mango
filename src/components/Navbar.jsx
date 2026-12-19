import React, { useState } from "react";

const NAV_LINKS = [
  { label: "Discover", href: "#Discover" },
  { label: "Learning", href: "#Learning" },
  { label: "Academics", href: "#Academics" },
  { label: "Exams", href: "#Exams" },
];

function Navbar({ onGetStarted }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200/80 bg-[#f4f4f2]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-10">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2 text-neutral-900">
          <svg
            className="h-4 w-4 text-neutral-900"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <circle cx="12" cy="6" r="2.2" />
            <circle cx="17.2" cy="9.5" r="2.2" />
            <circle cx="15.2" cy="16" r="2.2" />
            <circle cx="8.8" cy="16" r="2.2" />
            <circle cx="6.8" cy="9.5" r="2.2" />
            <circle cx="12" cy="11.5" r="1.5" />
          </svg>
          <span className="font-sans text-lg font-medium tracking-tight">
            mango
          </span>
        </a>

        {/* Center Nav Links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-neutral-200/90 bg-white/80 p-1 text-xs font-medium text-neutral-600 shadow-xs md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 transition hover:bg-neutral-900 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onGetStarted}
            className="rounded-full bg-neutral-900 px-4 py-1.5 text-xs font-medium text-white transition hover:bg-neutral-700 cursor-pointer"
          >
            Get Started
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-800 md:hidden"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7h16M4 12h16M4 17h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-neutral-200/80 bg-[#f4f4f2] px-6 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-2 text-sm font-medium text-neutral-700">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 transition hover:bg-neutral-200/70 hover:text-neutral-950"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

export default Navbar;