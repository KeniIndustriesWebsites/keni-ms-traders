"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 hero-fade-in ${
        scrolled
          ? "bg-primary-dark/95 backdrop-blur-md shadow-lg py-2"
          : "bg-primary-dark/40 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src="/logo.png"
              alt="MS Traders Logo"
              className="w-12 h-12 rounded-full object-cover border-2 border-gold/60 group-hover:border-gold transition-colors duration-300"
            />
            <div>
              <h1 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-wide group-hover:text-gold transition-colors duration-300">
                MS TRADERS
              </h1>
              <p className="text-[10px] tracking-[0.3em] text-gold-light/70 font-body uppercase">
                Women&apos;s Clothing
              </p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative font-body text-sm font-medium text-white/85 hover:text-gold transition-colors duration-300 group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-gold to-gold-light group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
            <a
              href="tel:+919996484408"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold text-primary-dark font-body font-semibold text-sm rounded-full hover:bg-gold-light hover:shadow-[0_0_20px_rgba(201,168,76,0.3)] transition-all duration-300"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              Call Now
            </a>
          </div>

          <div className="md:hidden flex items-center gap-3">
            <a
              href="tel:+919996484408"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-gold text-primary-dark font-body font-semibold text-xs rounded-full hover:bg-gold-light transition-all duration-300"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              Call
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex flex-col gap-1.5 p-2 group"
              aria-label="Toggle menu"
            >
              <span className={`w-6 h-0.5 bg-white block transition-all duration-300 group-hover:bg-gold ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`w-6 h-0.5 bg-white block transition-all duration-300 ${isOpen ? "opacity-0" : ""}`} />
              <span className={`w-6 h-0.5 bg-white block transition-all duration-300 group-hover:bg-gold ${isOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>
      </div>

      <div
        className={`md:hidden bg-primary-dark/95 border-t border-white/10 overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 py-4 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block py-3 px-4 font-body text-white/80 hover:text-gold hover:bg-white/5 rounded-lg transition-all duration-200"
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
