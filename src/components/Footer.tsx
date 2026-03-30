"use client";

import Link from "next/link";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const categories = [
  "Sarees",
  "Salwar Suits",
  "Kurtis",
  "Lehengas",
  "Gowns",
  "Western Wear",
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-primary-dark to-[#3a0f22] text-white/90">
      {/* Decorative top border */}
      <div className="h-1 bg-gradient-to-r from-gold via-primary-light to-gold" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.png"
                alt="MS Traders Logo"
                className="w-10 h-10 rounded-full object-cover border-2 border-gold"
              />
              <div>
                <h3 className="font-heading text-xl font-bold text-white">
                  MS TRADERS
                </h3>
                <p className="text-[9px] tracking-[0.3em] text-gold-light uppercase">
                  Women&apos;s Clothing
                </p>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed font-body mb-4">
              Your trusted destination for premium women&apos;s clothing. From traditional Indian
              wear to modern Western fashion, we bring you quality and elegance since 2021.
            </p>
            <div className="flex items-center gap-2">
              <span className="text-xs font-body text-gold border border-gold/40 rounded-full px-3 py-1">
                ISO 9001:2015
              </span>
              <span className="text-xs font-body text-gold border border-gold/40 rounded-full px-3 py-1">
                GST Registered
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-gold mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm font-body text-white/60 hover:text-gold transition-colors duration-200 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold/40" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-gold mb-5">
              Categories
            </h4>
            <ul className="space-y-3">
              {categories.map((cat) => (
                <li key={cat}>
                  <Link
                    href="/products"
                    className="text-sm font-body text-white/60 hover:text-gold transition-colors duration-200 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold/40" />
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-gold mb-5">
              Get in Touch
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-gold mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                <div>
                  <p className="text-sm font-body text-white/80">+91 99964 84408</p>
                  <p className="text-sm font-body text-white/80">+91 74949 98457</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-gold mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                <div>
                  <p className="text-sm font-body text-white/80">contact.mstrader@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-gold mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                <div>
                  <p className="text-sm font-body text-white/80">
                    Kular, Jalandhar<br />Punjab - 144625
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs font-body text-white/40">
              &copy; {new Date().getFullYear()} MS Traders. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-xs font-body text-white/40">
              <span>GSTIN: 03ORYPS3057L1ZO</span>
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <span>UDYAM: PB-10-0155046</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
