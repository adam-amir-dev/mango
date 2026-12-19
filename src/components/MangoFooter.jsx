import React from "react";

export default function MangoFooter({
  logoText = "mango",
  tagline = "From calories to vitamins, from health impact to ingredient comparisons everything explained clearly.",
  copyright = "© 2026 mango. All rights reserved.",
  productLinks = [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Integrations", href: "#integrations" },
    { label: "Updates", href: "#updates" },
  ],
  resourceLinks = [
    { label: "Documentation", href: "#docs" },
    { label: "Guides", href: "#guides" },
    { label: "Blog", href: "#blog" },
    { label: "Support", href: "#support" },
  ],
}) {
  return (
    <footer className="relative w-full overflow-hidden bg-[#f4f4f2] pt-16 pb-12 font-sans text-neutral-900 antialiased sm:pt-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {/* Top Content Row */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-12 md:gap-8">
          
          {/* Logo & Tagline */}
          <div className="md:col-span-6 lg:col-span-5">
            <a href="#" className="flex items-center gap-2 text-neutral-900">
              {/* Four-lobed warm golden icon */}
              <div className="grid grid-cols-2 gap-0.5 text-[#d99436]">
                <span className="h-2 w-2 rounded-full bg-current" />
                <span className="h-2 w-2 rounded-full bg-current opacity-90" />
                <span className="h-2 w-2 rounded-full bg-current opacity-80" />
                <span className="h-2 w-2 rounded-full bg-current opacity-95" />
              </div>
              <span className="text-xl font-bold tracking-tight lowercase">
                {logoText}
              </span>
            </a>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-neutral-500">
              {tagline}
            </p>
          </div>

          {/* Navigation Links Columns */}
          <div className="grid grid-cols-2 gap-6 sm:col-span-1 md:col-span-6 lg:col-span-7 lg:pl-16">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900">
                Product
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-neutral-500">
                {productLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="transition hover:text-neutral-900">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900">
                Resources
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-neutral-500">
                {resourceLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="transition hover:text-neutral-900">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* Divider Line */}
        <hr className="mt-14 border-neutral-200/80" />

        {/* Bottom Legal Row */}
        <div className="relative z-10 mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-[11px] text-neutral-500">
          <div>{copyright}</div>
          <div className="flex items-center gap-6">
            <a href="#terms" className="underline underline-offset-2 transition hover:text-neutral-900">
              Terms of Service
            </a>
            <a href="#privacy" className="underline underline-offset-2 transition hover:text-neutral-900">
              Privacy Policy
            </a>
          </div>
        </div>

        {/* Massive Backdrop Watermark Typography */}
        <div 
          className="pointer-events-none select-none absolute inset-x-0 bottom-[-2.5rem] flex justify-center text-center leading-none"
          aria-hidden="true"
        >
          <span className="font-sans font-bold text-[18vw] tracking-tight text-neutral-200/40 select-none lowercase md:text-[14vw]">
            {logoText}
          </span>
        </div>

      </div>
    </footer>
  );
}