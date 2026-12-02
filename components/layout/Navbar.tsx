"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/config";
import { scrollToTarget } from "@/engine";

const navLinks = [
  { href: "/", label: "UniCon 27" },
  { href: "/about", label: "About" },
  { href: "/hall-of-fame", label: "Hall of Fame" },
  { href: "/posts", label: "Briefings" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const handleRegister = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      scrollToTarget("#registration");
    }
  };

  return (
    <header className="site-header fixed top-0 inset-x-0 z-[9600] px-4 sm:px-8 pt-4 pointer-events-none">
      <div className="site-header-bar pointer-events-auto mx-auto max-w-7xl flex items-center justify-between gap-4 rounded-full px-4 sm:px-6 py-2.5 bg-[rgba(17,22,11,0.78)] backdrop-blur-xl border border-[rgba(242,236,220,0.16)] shadow-[0_12px_36px_rgba(0,0,0,0.28)] transition-all duration-300">
        {/* Crest & Wordmark */}
        <Link
          href="/"
          className="group inline-flex items-center gap-3 text-[#F2ECDC] shrink-0 min-h-[32px] py-1 px-2 rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:text-[#D6A94F] hover:bg-[rgba(214,169,79,0.08)]"
        >
          <Image
            src="/images/logos/UniCon.svg"
            alt=""
            width={34}
            height={28}
            priority
            className="h-7 w-auto object-contain transition-transform duration-500 group-hover:rotate-12"
          />
          <span className="font-display text-lg sm:text-xl tracking-[-0.02em] leading-none">
            UniCon
            <span className="font-mono text-xs text-[#D6A94F] ml-1 align-super">
              27
            </span>
          </span>
        </Link>

        {/* Primary Desktop Links (Keyed per pathname to reset sticky hover on back nav) */}
        <nav
          key={pathname}
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6"
        >
          {navLinks.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`draw font-mono text-xs uppercase tracking-[0.14em] py-2 min-h-[28px] px-1.5 ${
                  active
                    ? "text-[#D6A94F]"
                    : "text-[#F2ECDC] hover:text-[#E8C574]"
                }`}
              >
                <span className="roll" data-label={item.label}>
                  <span className="roll__t">{item.label}</span>
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Right Actions (Keep mobile bar spacious by moving register button into menu on < 640px) */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/#registration"
            onClick={handleRegister}
            data-fill=""
            data-magnetic="0.18"
            className="hidden sm:inline-flex btn btn--brass !px-5 !py-2 !text-[11px] shrink-0"
          >
            <span className="btn__fill" aria-hidden="true" />
            <span className="btn__label">
              <span>{siteConfig.registration.isOpen ? "Register" : "Pre-Register"}</span>
              <ArrowUpRight size={13} />
            </span>
          </Link>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden shrink-0 inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border border-[rgba(242,236,220,0.2)] text-[#F2ECDC] hover:border-[#D6A94F] hover:text-[#D6A94F] transition-all cursor-pointer"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Sheet */}
      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="false"
          aria-label="Mobile Navigation"
          className="pointer-events-auto md:hidden mt-3 mx-auto max-w-7xl rounded-3xl bg-[#14190D]/95 backdrop-blur-2xl border border-[rgba(214,169,79,0.28)] p-6 shadow-2xl"
        >
          <nav aria-label="Mobile links" className="flex flex-col divide-y divide-[rgba(242,236,220,0.12)]">
            {navLinks.map((item, idx) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between py-4 min-h-[48px] font-display text-2xl transition-colors ${
                    active ? "text-[#D6A94F]" : "text-[#F2ECDC] hover:text-[#D6A94F]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#B9B29F]">
                    0{idx + 1}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="pt-4 mt-2 flex flex-col gap-4 border-t border-[rgba(242,236,220,0.12)]">
            <Link
              href="/#registration"
              onClick={handleRegister}
              className="btn btn--brass w-full justify-center"
            >
              <span className="btn__label">
                <span>
                  {siteConfig.registration.isOpen
                    ? "Register Delegate"
                    : "Pre-Register"}
                </span>
                <ArrowUpRight size={14} />
              </span>
            </Link>
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#B9B29F]">
              <span>Feb 6 and 7, 2027</span>
              <a
                href={`mailto:${siteConfig.socials.email}`}
                className="draw text-[#D6A94F]"
              >
                {siteConfig.socials.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
