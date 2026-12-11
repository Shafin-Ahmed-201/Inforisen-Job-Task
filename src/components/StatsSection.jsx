import { ArrowUpRightIcon, SectionPill } from './ui/SectionHeader';
import starLeft from '../assets/images/Star 3.png';
import starRight from '../assets/images/Star 2.png';
import cardBgOne from '../assets/images/Rectangle 34624899.png';
import cardBgTwo from '../assets/images/Rectangle 34624898.png';

const STATS = [
  {
    label: 'Total Active Users',
    value: '13,485',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    label: 'Total Services',
    value: '4,298',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
  {
    label: 'Total Users',
    value: '13,590',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    label: 'Total Orders',
    value: '13,90,199',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M9 7h6M9 11h6M9 15h4" />
      </svg>
    ),
  },
  {
    label: 'Total Completed Orders',
    value: '11,09,869',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    label: 'Total Ticket',
    value: '10,561',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        <path d="M9 12h6" />
      </svg>
    ),
  },
];

function StatCard({ label, value, icon, bgImage }) {
  return (
     <div
      className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0d0907] px-6 py-7 text-center transition-all duration-300 hover:border-[#ff8a3d]/50 hover:-translate-y-0.5 group"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
      }}
    >
      {/* Bottom warm radial glow */}
      <div
        className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 w-48 h-24 rounded-full opacity-55 group-hover:opacity-85 transition-opacity"
      />
      <div className="relative z-10 flex flex-col items-center">
        <div className="text-[#ff8a3d] mb-3">{icon}</div>
        <p className="text-xs text-white/75 mb-1.5">{label}</p>
        <p className="font-display font-bold text-2xl sm:text-[26px] text-[#ff8a3d] tracking-tight">
          {value}
        </p>
      </div>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section
  className="relative overflow-hidden bg-black py-16 sm:py-24"
  style={{
    backgroundImage: `url(${starLeft}), url(${starRight})`,
    backgroundPosition: 'left center, right center',
    backgroundRepeat: 'no-repeat, no-repeat',
    backgroundSize: 'auto 100%, auto 100%',
  }}
>
      {/* Side warm ambient glows */}
      <div
        className="pointer-events-none absolute -left-32 bottom-10 w-[420px] h-[420px] rounded-full opacity-35 blur-3xl"
        style={{ background: 'radial-gradient(circle, #f26522 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute -right-32 bottom-10 w-[420px] h-[420px] rounded-full opacity-35 blur-3xl"
        style={{ background: 'radial-gradient(circle, #f26522 0%, transparent 70%)' }}
      />

      {/* Subtle decorative 4-point stars */}
      <span className="pointer-events-none absolute top-12 left-1/2 text-[#ff8a3d]/60 text-sm">✦</span>
      <span className="pointer-events-none absolute top-44 left-[7%] text-[#ff8a3d]/50 text-xs">✦</span>
      <span className="pointer-events-none absolute top-32 right-[7%] text-[#ff8a3d]/50 text-xs">✦</span>
      <span className="pointer-events-none absolute top-56 left-[27%] text-[#ff8a3d]/45 text-2xl">✦</span>

      <div className="relative z-10 max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Two-Column Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-16 sm:mb-20">
          <div className="lg:col-span-6">
            <div className="mb-4">
              <SectionPill>Global Leader in SMM</SectionPill>
            </div>
            <h2 className="font-mono-heading font-bold text-2xl sm:text-3xl text-[#ff8a3d] mb-4">
              #1 Global Growth Platform
            </h2>
            <p className="font-mono-heading text-lg sm:text-[22px] leading-snug text-white/95">
              Join us today, and let&apos;s take your social media expertise to the next level!
            </p>
          </div>

          <div className="lg:col-span-6 lg:pt-8">
            <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed mb-6 max-w-lg">
              We started as a wholesale SMM panel built for resellers. We grew into a platform
              trusted by creators, agencies, and brands across 20+ countries, with one dashboard,
              fast delivery, and pricing that actually leaves room for profit.
            </p>
            <a
              href="#faq"
              className="btn-orange-glow inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white"
            >
              <span>Get In Touch</span>
              <ArrowUpRightIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* 4 Top Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-5">
          {STATS.slice(0, 4).map((stat, index) => (
  <StatCard
    key={stat.label}
    {...stat}
    bgImage={index % 2 === 0 ? cardBgOne : cardBgTwo}
  />
))}
        </div>

        {/* 2 Centered Bottom Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-[560px] mx-auto mb-12">
          {STATS.slice(4).map((stat, index) => (
  <StatCard
    key={stat.label}
    {...stat}
    bgImage={(index + 4) % 2 === 0 ? cardBgOne : cardBgTwo}
  />
))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <a
            href="#services"
            className="btn-orange-glow inline-flex items-center gap-2 px-7 py-3 rounded-lg text-xs sm:text-sm font-semibold text-white"
          >
            <span>Starting Prices</span>
            <ArrowUpRightIcon className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}