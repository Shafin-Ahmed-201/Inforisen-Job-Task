import { useState } from 'react';
import { ArrowUpRightIcon, SectionPill, StarSparkles } from './ui/SectionHeader';
import faqBgImage from '../assets/images/3b400dc60b5809e1050faf7199bb9a66dc115ae3.jpg';

const FAQS = [
  {
    q: 'What is an SMM panel?',
    a: 'An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing.',
  },
  {
    q: 'Is my account safe? Do you need my password?',
    a: 'Your account is completely safe. We never ask for your social media password or private credentials — only the public link or username where you want the service delivered.',
  },
  {
    q: 'How fast does delivery start?',
    a: 'Most orders start automatically within 1 minute of placement. Exact start time and speed are listed on every service description before you order.',
  },
  {
    q: 'Do you offer refills?',
    a: 'Yes, eligible services include automatic or one-click refill guarantees directly from your dashboard if any drop occurs within the refill window.',
  },
  {
    q: 'Can I get a refund?',
    a: 'Yes. If an order fails, cancels, or delivers partially, the remaining balance is credited back to your Inforisen wallet within 12 hours.',
  },
  {
    q: 'What is drip feed delivery?',
    a: 'Drip feed splits a large order into smaller batches delivered over intervals so your growth appears natural and steady.',
  },
  {
    q: 'What is the minimum order?',
    a: 'You can start testing most services with a minimum order of just 100 units and a minimum deposit of $1.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative overflow-hidden bg-black py-16 sm:py-24">
      {/* Background Image + Dark Vignette */}
      <img
        src={faqBgImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-35"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.28) 42%, rgba(0,0,0,0.82) 100%), linear-gradient(180deg, #000000 0%, transparent 16%, transparent 84%, #000000 100%)',
        }}
      />
      <div className="relative z-10 max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 text-left">
            <StarSparkles align="left" />
            <div className="mb-4">
              <SectionPill>Frequently Asked Question</SectionPill>
            </div>
            <h2 className="font-mono-heading font-bold text-2xl sm:text-3xl leading-snug text-white mb-4">
              <span className="text-[#ff8a3d]">Most Asked Questions</span>
              <span className="block mt-1">On Our SMM Panel</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/65 leading-relaxed mb-7 max-w-xs">
              See our replies to some of the most asked questions about SMM panels.
            </p>
            <a
              href="#footer"
              className="btn-orange-glow inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white"
            >
              <span>Contact Us</span>
              <ArrowUpRightIcon className="w-4 h-4" />
            </a>
          </div>

          {/* Right Column Accordion */}
          <div className="lg:col-span-7 space-y-2.5">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-lg transition-all duration-200 ${
                    isOpen
                      ? 'bg-[#f25c05] text-white shadow-[0_12px_32px_rgba(242,92,5,0.35)]'
                      : 'bg-transparent border-b border-white/10 text-white hover:bg-white/[0.03]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer"
                  >
                    <span className="font-display font-semibold text-sm sm:text-[15px]">
                      {item.q}
                    </span>
                    <span
                      className={`w-6 h-6 rounded flex items-center justify-center text-sm font-bold shrink-0 ml-4 ${
                        isOpen ? 'bg-white text-[#f25c05]' : 'bg-[#f25c05] text-white'
                      }`}
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-[13px] text-white/95 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
