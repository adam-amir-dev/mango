import React from "react";

const DEFAULT_TEAM = [
  {
    name: "Muhammad Adam",
    role: "Founder",
    bio: "Building intelligent learning tools that help students understand concepts clearly and stay ahead.",
    imageUrl: "",
    linkedinUrl: "#",
    xUrl: "#",
  },
  {
    name: "Adamu Hassan",
    role: "Co Founder",
    bio: "Designing student-first curricula and adaptive study workflows backed by classroom research.",
    imageUrl: "",
    linkedinUrl: "#",
    xUrl: "#",
  },
  {
    name: "Salma Isah",
    role: "Product Manager",
    bio: "Shaping simple, reliable digital schooling experiences for students, teachers, and parents.",
    imageUrl: "",
    linkedinUrl: "#",
    xUrl: "#",
  },
];

export default function EducationExperts({
  headingTop = "Developed by world class",
  headingBottom = "education professionals",
  subtitle = "Every feature is crafted with educators to unlock clearer learning for students.",
  team = DEFAULT_TEAM,
}) {
  return (
    <section className="w-full bg-[#f4f4f2] py-16 font-sans text-neutral-900 antialiased sm:py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {/* Header Block */}
        <div className="max-w-2xl">
          <h2 className="font-serif text-4xl font-medium tracking-tight text-neutral-900 sm:text-5xl md:text-[52px] md:leading-[1.08]">
            {headingTop}
            <span className="block bg-gradient-to-r from-[#8f8d58] via-[#6d714a] to-[#3f442e] bg-clip-text font-normal text-transparent">
              {headingBottom}
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-500">
            {subtitle}
          </p>
        </div>

        {/* 3-Column Team Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <article key={member.name} className="group flex flex-col">
              {/* Outer Soft Rounded Frame */}
              <div className="relative flex h-[280px] w-full items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-b from-[#ebeae6] to-[#f4f4f2] p-6">
                {/* Inner Portrait Card with Warm Amber Horizon */}
                <div className="relative h-full w-[210px] overflow-hidden rounded-2xl bg-[linear-gradient(180deg,#d8d4cb_0%,#cfc2a8_48%,#e6a13b_76%,#c47d24_100%)] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.2)]">
                  {member.imageUrl ? (
                    <img
                      src={member.imageUrl}
                      alt={member.name}
                      className="h-full w-full object-cover object-top grayscale contrast-110 mix-blend-multiply transition duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-end justify-center">
                      <svg
                        className="h-44 w-44 text-neutral-900/75"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>

              {/* Details Below Card */}
              <div className="mt-5 px-2">
                <h3 className="font-serif text-xl font-medium tracking-tight text-neutral-900">
                  {member.name}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-neutral-500">
                  {member.role}
                </p>
                <p className="mt-3 max-w-xs text-xs leading-relaxed text-neutral-500">
                  {member.bio}
                </p>

                {/* Social Icons */}
                <div className="mt-4 flex items-center gap-3 text-neutral-800">
                  <a
                    href={member.linkedinUrl}
                    aria-label={`${member.name} on LinkedIn`}
                    className="inline-flex h-5 w-5 items-center justify-center rounded-[4px] bg-neutral-900 text-[10px] font-bold text-white transition hover:bg-neutral-700"
                  >
                    in
                  </a>
                  <a
                    href={member.xUrl}
                    aria-label={`${member.name} on X`}
                    className="inline-flex h-5 w-5 items-center justify-center text-neutral-700 transition hover:text-neutral-950"
                  >
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}