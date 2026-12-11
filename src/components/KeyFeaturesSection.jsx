import { useState } from 'react';
import { SectionPill, StarSparkles } from './ui/SectionHeader';
import ellipseLeft from '../assets/images/Ellipse 1832.png';
import ellipseRight from '../assets/images/Ellipse 1833.png';

import apiIcon from '../assets/images/api-integration-smm-panel.png';
import massOrderIcon from '../assets/images/massorder-smm-panel.png';
import dripIcon from '../assets/images/order-start-in-1-minute.png';
import dashboardIcon from '../assets/images/user-friendly-dashboard.png';
import qualityIcon from '../assets/images/high-quality-engagements.png';
import refundIcon from '../assets/images/refund-opportunity.png';

const FEATURE_PAGES = [
  [
    {
      title: 'API Integration',
      icon: apiIcon,
      description:
        'Our SMM panel API runs on REST with JSON response, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration.',
    },
    {
      title: 'Mass Order',
      icon: massOrderIcon,
      description:
        'Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign. The more you order, the more you save.',
    },
    {
      title: 'Drip Feed System',
      icon: dripIcon,
      description:
        'Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel.',
    },
  ],
  [
    {
      title: 'User-Friendly Dashboard',
      icon: dashboardIcon,
      description:
        'Manage funds, track real-time order progress, request refills, and open support tickets from one clean interface designed for both desktop and mobile users.',
    },
    {
      title: 'High-Retention Delivery',
      icon: qualityIcon,
      description:
        'Every service is benchmarked for low drop rates and consistent speed so your campaigns maintain strong engagement long after completion.',
    },
    {
      title: 'Instant Auto-Refunds',
      icon: refundIcon,
      description:
        'If an order fails or delivers partially, our system automatically credits the remaining balance back to your wallet without manual delays.',
    },
  ],
];

export default function KeyFeaturesSection() {
  const [page, setPage] = useState(0);
  const currentCards = FEATURE_PAGES[page];

  const handlePrev = () => setPage((p) => (p === 0 ? FEATURE_PAGES.length - 1 : p - 1));
  const handleNext = () => setPage((p) => (p === FEATURE_PAGES.length - 1 ? 0 : p + 1));

  return (
    <section
  id="features"
  className="relative bg-[#070504] py-16 sm:py-24"
  style={{
    backgroundImage: `url(${ellipseLeft}), url(${ellipseRight})`,
    backgroundPosition: 'left bottom, right top',
    backgroundRepeat: 'no-repeat, no-repeat',
    backgroundSize: 'auto, auto',
  }}
>
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <StarSparkles />
          <div className="mb-4">
            <SectionPill>Key Features</SectionPill>
          </div>
          <h2 className="font-mono-heading font-bold text-2xl sm:text-3xl text-white mb-4">
            Key Features of <span className="text-[#ff8a3d]">Our SMM Panel</span>
          </h2>
          <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
            From API integration to drip-feed control, every feature in our SMM panel is built to
            give resellers, creators, and agencies full control over how their orders run.
          </p>
        </div>

        {/* 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {currentCards.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-[#ff8a3d]/35 bg-[#120d0a] p-6 sm:p-7 flex flex-col transition-all duration-300 hover:border-[#ff8a3d] hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-[#1d140e] border border-[#ff8a3d]/35 flex items-center justify-center p-2 mb-5">
                <img src={item.icon} alt={item.title} className="w-8 h-8 object-contain" />
              </div>
              <h3 className="font-display font-bold text-base sm:text-lg text-[#ff8a3d] mb-3">
                {item.title}
              </h3>
              <p className="text-xs sm:text-[13px] text-white/70 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Carousel Controls */}
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous features"
            className="w-7 h-7 rounded-full flex items-center justify-center text-white/70 hover:text-[#ff8a3d] transition-colors cursor-pointer"
          >
            ‹
          </button>
          <div className="flex items-center gap-1.5">
            {FEATURE_PAGES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setPage(idx)}
                aria-label={`Feature page ${idx + 1}`}
                className={`h-1 rounded-full transition-all cursor-pointer ${
                  idx === page ? 'w-6 bg-[#f26522]' : 'w-2.5 bg-white/25 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next features"
            className="w-7 h-7 rounded-full flex items-center justify-center text-[#ff8a3d] hover:text-white transition-colors cursor-pointer"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
