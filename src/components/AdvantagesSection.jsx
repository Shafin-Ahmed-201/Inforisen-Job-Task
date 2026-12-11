import { ArrowUpRightIcon, SectionPill, StarSparkles } from './ui/SectionHeader';

import highQualityIcon from '../assets/images/high-quality-engagements.png';
import wideRangeIcon from '../assets/images/wide-range-of-services.png';
import dashboardIcon from '../assets/images/user-friendly-dashboard.png';
import costEffectiveIcon from '../assets/images/cost-effective-smm-services.png';
import paymentSystemIcon from '../assets/images/ten-methods-payment-system.png';
import orderStartIcon from '../assets/images/order-start-in-1-minute.png';
import avgResponseIcon from '../assets/images/avg-response-under-5-minutes.png';
import refundIcon from '../assets/images/refund-opportunity.png';
import countrySpecificIcon from '../assets/images/country-specific-services.png';
import bgImage from '../assets/images/Bg.png';

const ADVANTAGES = [
  {
    title: 'High-Quality Engagements',
    icon: highQualityIcon,
    description:
      'Every service on our panel delivers real-looking engagement backed by both real accounts and bot-based sources, whichever fits your goal. Drop rates stay below 5% across most services, meaning the numbers you order hold after delivery. Whether you need volume at speed or quality that lasts, both options are available on the same panel.',
  },
  {
    title: 'Wide Range of Services',
    icon: wideRangeIcon,
    description:
      'From Instagram and TikTok to LinkedIn, Spotify, Discord, Threads, and even website traffic, our SMM panel covers every major platform in one place. No need to juggle multiple providers for different campaigns.',
  },
  {
    title: 'User-Friendly Dashboard',
    icon: dashboardIcon,
    description:
      'Everything runs from one dashboard: add funds, place orders, track deliveries, check refunds, raise support tickets, and stay updated on announcements, all from desktop or mobile. No complicated navigation, no switching between pages. First-time users find their way around without any guidance.',
  },
  {
    title: 'Cost-Effective SMM Services (From $0.01)',
    icon: costEffectiveIcon,
    description:
      'You do not need a big budget to grow on social media. Every service on our panel starts at just $0.01, with a minimum order of 100 units, so you can test any service without overspending. Regular buyers get exclusive discounts, and bulk orders run at wholesale rates, meaning the more you order, the more you save.',
  },
  {
    title: '10+ methods Payment Systems',
    icon: paymentSystemIcon,
    description:
      'Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTB, Dmoney, MCash, and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways.',
  },
  {
    title: 'Orders start in 1 minute',
    icon: orderStartIcon,
    description:
      'Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, so you always know what to expect before ordering. No guessing, no waiting around for updates, just place your order and watch it run live from your dashboard.',
  },
  {
    title: 'Avg response under 5 minutes (24/7 Support)',
    icon: avgResponseIcon,
    description:
      'Our support team is available around the clock across Telegram and Facebook. Reach us on Telegram, and most responses come back instantly maximum wait time is 5 minutes. Whether you are troubleshooting an order at midnight or managing a campaign over the weekend, someone is always ready. Support is available in English, Bangla, Hindi, and Urdu.',
  },
  {
    title: 'Refund Opportunity',
    icon: refundIcon,
    description:
      'Every order on our panel is covered. If your order fails, delivers partially, or runs into a payment issue, you are eligible for a refund, no exceptions. Submit your request directly from the dashboard or contact our support team, and the amount gets credited to your panel balance within 12 hours. Every service qualifies, no fine print.',
  },
  {
    title: 'Country-Specific Services',
    icon: countrySpecificIcon,
    description:
      'Not all engagement is equal. Our panel offers country-specific services across 20+ countries, including the USA, UK, India, Brazil, the Arab, and more. So, your followers, likes, and views come from the audience that actually matters to your campaign.',
  },
];

export default function AdvantagesSection() {
  return (
    <section
  className="relative overflow-hidden bg-black py-16 sm:py-24"
  style={{
    backgroundImage: `url(${bgImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  }}
>
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <StarSparkles />
          <div className="mb-4">
            <SectionPill>The key Power</SectionPill>
          </div>
          <h2 className="font-mono-heading font-bold text-2xl sm:text-3xl leading-snug text-white mb-4">
            Advantages of Using{' '}
            <span className="text-[#ff8a3d]">Our Top SMM Panels Services</span>
          </h2>
          <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
            Every order you place on our premium SMM panel comes backed by quality delivery,
            competitive pricing, and support that keeps your campaigns running without
            interruption.
          </p>
        </div>

        {/* 3x3 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {ADVANTAGES.map((item) => (
            <div
              key={item.title}
              className="relative overflow-hidden rounded-xl border border-[#ff8a3d]/25 bg-gradient-to-b from-[#170f0a] via-[#100b08] to-[#0b0806] p-6 sm:p-7 transition-all duration-300 hover:border-[#ff8a3d]/60 hover:-translate-y-1 group"
            >
              {/* Subtle top-left warm glow */}
              <div
                className="pointer-events-none absolute -top-12 -left-12 w-36 h-36 rounded-full opacity-25 group-hover:opacity-45 transition-opacity"
                style={{
                  background: 'radial-gradient(circle, rgba(242,101,34,0.45) 0%, transparent 70%)',
                }}
              />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-[#22160f] border border-[#ff8a3d]/30 flex items-center justify-center p-2 mb-5">
                  <img src={item.icon} alt={item.title} className="w-8 h-8 object-contain" />
                </div>
                <h3 className="font-display font-bold text-[15px] sm:text-base text-[#ff8a3d] mb-3 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-white/70 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <a
            href="#signup"
            className="btn-orange-glow inline-flex items-center gap-2 px-7 py-3 rounded-lg text-xs sm:text-sm font-semibold text-white"
          >
            <span>Buy Now</span>
            <ArrowUpRightIcon className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
