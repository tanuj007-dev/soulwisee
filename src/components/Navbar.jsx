import { useState } from "react";

const leftLinks = ["About", "Programs", "Transformations"];
const rightLinks = ["Resources", "Blog", "Contact"];

const CREAM = "#f1e6d1";

/** Small gold diamond used as a separator between links. */
function Dot() {
  return (
    <svg viewBox="0 0 8 8" aria-hidden className="h-1.5 w-1.5 shrink-0 text-[#c9a24b]" fill="currentColor">
      <path d="M4 0l4 4-4 4-4-4z" />
    </svg>
  );
}

/** Four-point sparkle accent. */
function Sparkle({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`h-3.5 w-3.5 shrink-0 text-[#c9a24b] ${className}`} fill="currentColor">
      <path d="M12 0c.6 5.4 2.4 8.6 12 12-9.6 3.4-11.4 6.6-12 12-.6-5.4-2.4-8.6-12-12C9.6 8.6 11.4 5.4 12 0Z" />
    </svg>
  );
}

function NavLink({ label }) {
  return (
    <a
      href={`#${label.toLowerCase()}`}
      className="font-montserrat text-[11px] font-medium uppercase tracking-[0.2em] text-[#4a4230] transition-colors hover:text-[#b8860b]"
    >
      {label}
    </a>
  );
}

/** Renders links with gold diamond separators between them. */
function LinkRow({ items }) {
  return (
    <>
      {items.map((label, i) => (
        <span key={label} className="flex items-center gap-4">
          {i > 0 && <Dot />}
          <NavLink label={label} />
        </span>
      ))}
    </>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 overflow-visible">
      {/* Cream bar */}
      <div className="relative" style={{ backgroundColor: CREAM }}>
        {/* Center lobe that dips below the bar to cradle the logo */}
        <svg
          className="pointer-events-none absolute left-1/2 top-full h-[44px] w-[300px] -translate-x-1/2"
          viewBox="0 0 300 48"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path d="M0 0 C60 0 55 44 150 44 C245 44 240 0 300 0 Z" fill={CREAM} />
        </svg>

        {/* TRULY CENTERED LOGO: Absolute positioned relative to the full-width header wrapper */}
        <a
          href="/"
          aria-label="The Mystic Guru — Home"
          className="absolute top-2 left-1/2 -translate-x-1/2 z-20 flex justify-center"
        >
          <img
            src="/logo_white.png"
            alt="The Mystic Guru — Dr. Sachin Bansal"
            className="h-[95px] w-auto mix-blend-multiply transform transition-transform duration-500 hover:scale-[1.03]"
          />
        </a>

        <nav className="mx-auto grid h-[76px] max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 lg:px-10">
          {/* Left links (perfectly centered vertically) */}
          <div className="hidden items-center gap-4 lg:flex">
            <LinkRow items={leftLinks} />
            <Sparkle className="ml-2" />
          </div>

          {/* Spacer column in the grid to clear space for the centered logo */}
          <div className="w-[300px] h-[76px]" />

          {/* Right links + CTA (perfectly centered vertically) */}
          <div className="hidden items-center justify-end gap-4 lg:flex">
            <Sparkle className="mr-2" />
            <LinkRow items={rightLinks} />
            <a
              href="#book"
              className="font-montserrat ml-3 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#cba13c] to-[#a9761d] px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#fff8e7] shadow-[0_4px_12px_rgba(169,118,29,0.35)] transition-all hover:brightness-110 whitespace-nowrap"
            >
              <Sparkle className="h-3 w-3 text-[#fff8e7]" />
              Book a Session
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="col-start-3 justify-self-end text-[#4a4230] lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </nav>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div
          className="flex flex-col gap-4 px-6 pb-6 pt-2 lg:hidden"
          style={{ backgroundColor: CREAM }}
        >
          {[...leftLinks, ...rightLinks].map((label) => (
            <NavLink key={label} label={label} />
          ))}
          <a
            href="#book"
            className="font-montserrat mt-1 inline-flex w-max items-center gap-2 rounded-full bg-gradient-to-b from-[#cba13c] to-[#a9761d] px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#fff8e7] shadow-md"
          >
            <Sparkle className="h-3 w-3 text-[#fff8e7]" />
            Book a Session
          </a>
        </div>
      )}
    </header>
  );
}
