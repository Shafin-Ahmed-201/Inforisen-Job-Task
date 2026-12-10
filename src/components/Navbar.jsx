import { useState } from 'react';
import { LockIcon } from './ui/SectionHeader';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Service', href: '#services' },
  { label: 'API', href: '#features' },
  { label: 'About Us', href: '#story' },
  { label: 'Contact Us', href: '#faq' },
  { label: 'Blog', href: '#blog' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isWarmMode, setIsWarmMode] = useState(true);

  return (
    <header className="sticky top-0 z-50 w-full bg-black/90 backdrop-blur-md border-b border-white/5">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          className="font-display font-bold text-xl sm:text-[22px] tracking-tight text-white hover:opacity-90 transition-opacity"
        >
          Inforisen
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[13px] font-medium text-white/80 hover:text-[#ff8a3d] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#signup"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white/90 hover:text-[#ff8a3d] transition-colors"
          >
            <LockIcon className="w-3.5 h-3.5" />
            <span>Sign Up</span>
          </a>

          {/* Warm Theme Toggle Pill */}
          <button
            type="button"
            onClick={() => setIsWarmMode((prev) => !prev)}
            aria-label="Toggle theme accent"
            className="relative w-12 h-6 rounded-full p-0.5 border border-[#ff8a3d]/50 bg-gradient-to-r from-[#2c190a] via-[#a3551a] to-[#ffbe6b] transition-all cursor-pointer shadow-[0_0_12px_rgba(255,138,61,0.35)]"
          >
            <span
              className={`flex items-center justify-center w-5 h-5 rounded-full bg-white text-[#f26522] shadow transition-transform duration-200 ${
                isWarmMode ? 'translate-x-6' : 'translate-x-0'
              }`}
            >
              <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="4" />
                <path
                  d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
        >
          {mobileOpen ? (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0a0807] border-t border-white/10 px-4 py-4 space-y-3">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 text-sm font-medium text-white/85 hover:text-[#ff8a3d] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 border-t border-white/10 flex items-center justify-between">
            <a
              href="#signup"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#ff8a3d]"
            >
              <LockIcon className="w-4 h-4" />
              <span>Sign Up</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
