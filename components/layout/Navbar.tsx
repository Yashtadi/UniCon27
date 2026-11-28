"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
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

  // Darken and blur navbar background after scrolling past 30px
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-forest-dark/95 backdrop-blur-md border-b border-cream/15 py-3 shadow-lg"
          : "bg-transparent py-5"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex flex-col">
            <span className="font-display text-2xl sm:text-3xl font-light text-cream-light tracking-wide group-hover:text-gold-light transition-colors">
              {siteConfig.event.name}
            </span>
            <span className="font-mono text-[10px] tracking-widest text-gold-light/90 uppercase -mt-1">
              {siteConfig.clubName}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "font-body text-xs uppercase tracking-wider transition-colors relative py-1",
                  isActive
                    ? "text-gold-light font-semibold"
                    : "text-cream-light/85 hover:text-cream-light"
                )}
              >
                {link.label}
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gold rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}

          {/* Registration CTA Button */}
          <Link
            href="/#register"
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full font-body text-xs font-semibold uppercase tracking-wider bg-gold text-forest-dark hover:bg-gold-light hover:shadow-md transition-all duration-200"
          >
            <span>Register</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-cream-light p-2 rounded-lg hover:bg-cream/10 transition-colors focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Animated Dropdown Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-forest-dark/98 backdrop-blur-md border-b border-cream/15 px-6 py-6 overflow-hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "font-body text-base py-1 transition-colors",
                      isActive
                        ? "text-gold-light font-semibold"
                        : "text-cream-light/85 hover:text-cream-light"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="pt-4 border-t border-cream/15 mt-2">
                <Link
                  href="/#register"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center inline-flex items-center justify-center gap-1.5 py-3 rounded-full font-body text-xs font-semibold uppercase tracking-wider bg-gold text-forest-dark hover:bg-gold-light transition-all"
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
