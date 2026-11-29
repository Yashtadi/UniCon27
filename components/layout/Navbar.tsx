"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/data/config";

const navLinks = [
  { label: "UniCon '27", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Hall of Fame", href: "/hall-of-fame" },
  { label: "Posts", href: "/posts" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-3 sm:top-5 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pointer-events-none">
      <nav
        className={cn(
          "pointer-events-auto mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 py-2.5 rounded-full transition-all duration-300 glass-border-gold",
          scrolled ? "glass-nav-scrolled" : "glass-nav"
        )}
      >
        {/* Brand Logo with Prominent UniCon Crest */}
        <Link href="/" className="group flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-cream/95 flex items-center justify-center p-1.5 shadow-sm transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/images/logos/UniCon.svg"
              alt="UniCon Crest"
              width={36}
              height={30}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-xl sm:text-2xl font-medium text-cream-light tracking-wide group-hover:text-gold-light transition-colors">
              {siteConfig.event.name}
            </span>
            <span className="font-mono text-[9px] tracking-[0.22em] text-gold-light/95 uppercase mt-0.5">
              {siteConfig.clubName}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "font-sans text-xs uppercase tracking-wider transition-colors relative py-1.5",
                  isActive
                    ? "text-gold-light font-semibold"
                    : "text-cream-light/90 hover:text-cream-light"
                )}
              >
                {link.label}
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-gold rounded-full shadow-[0_0_8px_rgba(201,168,76,0.7)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}

          {/* Solid Registration CTA Button */}
          <Link
            href="/#register"
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full font-sans text-xs font-semibold uppercase tracking-wider bg-gold text-forest-dark hover:bg-gold-light hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 shadow-sm"
          >
            <span>Register</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-cream-light p-2 rounded-full hover:bg-cream/15 transition-colors focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Floating Glass Dropdown Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto md:hidden mx-auto max-w-6xl mt-2 rounded-3xl glass-nav-scrolled glass-border-gold px-6 py-5"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "font-sans text-sm uppercase tracking-wider py-1.5 transition-colors",
                      isActive
                        ? "text-gold-light font-semibold"
                        : "text-cream-light/90 hover:text-cream-light"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="pt-3 border-t border-cream/15 mt-1">
                <Link
                  href="/#register"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center inline-flex items-center justify-center gap-1.5 py-3 rounded-full font-sans text-xs font-semibold uppercase tracking-wider bg-gold text-forest-dark hover:bg-gold-light transition-all"
                >
                  <span>Register for UniCon</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
