import fbIcon from "../assets/images/3d icon facebook.png";
import igIcon from "../assets/images/instagram.png";
import liIcon from "../assets/images/linkedin.png";
import xIcon from "../assets/images/3d icon x twitter.png";
import ttIcon from "../assets/images/3d icon tiktok 2.png";
import tgIcon from "../assets/images/3d icon telegram.png";

const SOCIALS = [
  { name: "Facebook", icon: fbIcon, href: "#facebook" },
  { name: "Instagram", icon: igIcon, href: "#instagram" },
  { name: "LinkedIn", icon: liIcon, href: "#linkedin" },
  { name: "X", icon: xIcon, href: "#x" },
  { name: "TikTok", icon: ttIcon, href: "#tiktok" },
  { name: "Telegram", icon: tgIcon, href: "#telegram" },
];

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-black pt-16 sm:pt-20 border-t border-white/5"
    >
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Brand + Socials Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-[#ff8a3d]/35">
          <div className="max-w-sm">
            <div
              className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight mb-3 text-transparent"
              style={{ WebkitTextStroke: "1px rgba(255,138,61,0.55)" }}
            >
              Inforisen
            </div>
            <p className="text-xs text-white/60 leading-relaxed">
              We are the World&apos;s best and cheapest wholesale SMM Panel
              services provider. All of our panels are cost-effective and
              genuine, with no bots or fake content.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#ff8a3d] mb-3 md:text-right">
              Follow Us On Social Media
            </p>
            <div className="flex items-center gap-2.5">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className="w-9 h-9 rounded-lg border border-white/15 bg-[#120d0a] flex items-center justify-center p-1.5 hover:border-[#ff8a3d] hover:-translate-y-0.5 transition-all"
                >
                  <img
                    src={s.icon}
                    alt={s.name}
                    className="w-5 h-5 object-contain"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* 5-Column Links Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 py-10 border-b border-white/10">
          {/* Address & Email */}
          <div className="col-span-2 sm:col-span-1 space-y-5">
            <div>
              <h4 className="text-xs font-semibold text-[#ff8a3d] mb-2">
                Address
              </h4>
              <p className="text-xs text-white/75 leading-relaxed">
                Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-[#ff8a3d] mb-1.5">
                Email
              </h4>
              <a
                href="mailto:info@dummy.com"
                className="text-xs text-white/75 hover:text-[#ff8a3d] transition-colors"
              >
                info@dummy.com
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold text-[#ff8a3d] mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-white/75">
              <li>
                <a
                  href="#home"
                  className="hover:text-[#ff8a3d] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-[#ff8a3d] transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#signup"
                  className="hover:text-[#ff8a3d] transition-colors"
                >
                  Sign Up
                </a>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-xs font-semibold text-[#ff8a3d] mb-3">Help</h4>
            <ul className="space-y-2 text-xs text-white/75">
              <li>
                <a
                  href="#features"
                  className="hover:text-[#ff8a3d] transition-colors"
                >
                  API
                </a>
              </li>
              <li>
                <a
                  href="#payment-methods"
                  className="hover:text-[#ff8a3d] transition-colors"
                >
                  Payment Method
                </a>
              </li>
              <li>
                <a
                  href="#blog"
                  className="hover:text-[#ff8a3d] transition-colors"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="#home"
                  className="hover:text-[#ff8a3d] transition-colors"
                >
                  Tutorial Video
                </a>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h4 className="text-xs font-semibold text-[#ff8a3d] mb-3">
              Our Services
            </h4>
            <ul className="space-y-2 text-xs text-white/75">
              <li>
                <a
                  href="#services"
                  className="hover:text-[#ff8a3d] transition-colors"
                >
                  Facebook SMM Panel
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-[#ff8a3d] transition-colors"
                >
                  Youtube SMM Channel
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-[#ff8a3d] transition-colors"
                >
                  TikTok SMM Channel
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-[#ff8a3d] transition-colors"
                >
                  X(Twitter) SMM Channel
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-[#ff8a3d] transition-colors"
                >
                  Telegram SMM Channel
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-[#ff8a3d] transition-colors"
                >
                  Spotify SMM Channel
                </a>
              </li>
            </ul>
          </div>

          {/* Service Area */}
          <div>
            <h4 className="text-xs font-semibold text-[#ff8a3d] mb-3">
              Service Area
            </h4>
            <ul className="space-y-2 text-xs text-white/75">
              <li>SMM Panel BD</li>
              <li>SMM Panel UK</li>
              <li>SMM Panel India</li>
              <li>SMM Panel Indonesia</li>
              <li>SMM Panel Thailand</li>
              <li>SMM Panel Pakistan</li>
            </ul>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/60">
          <p className="text-center sm:text-left">
            &copy; Copyright 2026 Inforisen | Owned and Operated by IT ORM |
            Trade License (TRAD/CHTG/001212/2025)
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#privacy"
              className="hover:text-[#ff8a3d] transition-colors"
            >
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-[#ff8a3d] transition-colors">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>

      {/* Giant Outlined Watermark with Ribbed Light Effect */}
      <div className="relative mt-4 pt-6 pb-8 select-none overflow-hidden text-center">
        <div
          className="font-display font-extrabold text-[64px] sm:text-[120px] lg:text-[200px] leading-none tracking-tight text-transparent"
          style={{ WebkitTextStroke: "1.5px rgba(255,138,61,0.45)" }}
        >
          Inforisen
        </div>
        {/* Horizontal Glass Ribbed Overlay */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-32"
          style={{
            background:
              "repeating-linear-gradient(180deg, rgba(255,255,255,0.06) 0px, rgba(0,0,0,0.85) 14px), radial-gradient(ellipse 50% 90% at 50% 100%, rgba(255,255,255,0.35) 0%, rgba(0,0,0,0.9) 70%)",
          }}
        />
      </div>
    </footer>
  );
}
