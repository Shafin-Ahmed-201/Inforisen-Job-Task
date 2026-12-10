import { useState } from 'react';
import { ArrowUpRightIcon, SectionPill, StarSparkles } from './ui/SectionHeader';

import facebookIcon from '../assets/images/facebook-smm-panel-icon.png';
import instagramIcon from '../assets/images/instagram-smm-panel-icon.png';
import youtubeIcon from '../assets/images/youtube-smm-panel-icon.png';
import linkedinIcon from '../assets/images/linkedin-smm-panel-icon.png';
import xTwitterIcon from '../assets/images/x-twitter-smm-panel-icon.png';
import tiktokIcon from '../assets/images/tiktok-smm-panel-icon.png';
import telegramIcon from '../assets/images/telegram-smm-panel-icon.png';
import spotifyIcon from '../assets/images/spotify-smm-panel-icon.png';
import soundcloudIcon from '../assets/images/sound-cloud-smm-panel-icon.png';
import threadsIcon from '../assets/images/threads-smm-panel-icon.png';
import discordIcon from '../assets/images/discord-smm-panel-icon.png';
import trafficIcon from '../assets/images/website-traffic-smm-panel-icon.png';
import shopeeIcon from '../assets/images/shopee-smm-panel-icon.png';

import heroWoman from '../assets/images/Hero-Image.png';

const PLATFORMS = [
  {
    id: 'facebook',
    name: 'Facebook',
    icon: facebookIcon,
    title: 'Best SMM Panel for Facebook',
    description:
      "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.",
    cta: 'Our Facebook Service',
    metrics: [
      { label: 'Starting Price', value: '$0.01 / 1K' },
      { label: 'Delivery Start', value: 'Under 1 Min' },
      { label: 'Active Services', value: '620+' },
    ],
  },
  {
    id: 'instagram',
    name: 'Instagram',
    icon: instagramIcon,
    title: 'Best SMM Panel for Instagram',
    description:
      'Grow your Instagram profile with real-looking followers, story views, reels plays, and targeted likes. Built for creators, brands, and resellers who want consistent retention and instant delivery.',
    cta: 'Our Instagram Service',
    metrics: [
      { label: 'Starting Price', value: '$0.02 / 1K' },
      { label: 'Delivery Start', value: 'Instant' },
      { label: 'Active Services', value: '840+' },
    ],
  },
  {
    id: 'youtube',
    name: 'YouTube',
    icon: youtubeIcon,
    title: 'Best SMM Panel for YouTube',
    description:
      'Boost your YouTube channel with high-retention views, watch time hours, subscribers, and live stream viewers. Safe, drip-fed delivery designed to support long-term channel monetization.',
    cta: 'Our YouTube Service',
    metrics: [
      { label: 'Starting Price', value: '$0.15 / 1K' },
      { label: 'Delivery Start', value: '1-5 Mins' },
      { label: 'Active Services', value: '510+' },
    ],
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: linkedinIcon,
    title: 'Best SMM Panel for LinkedIn',
    description:
      'Strengthen your professional brand authority with LinkedIn company page followers, post reactions, and targeted profile connections trusted by B2B marketers and agencies.',
    cta: 'Our LinkedIn Service',
    metrics: [
      { label: 'Starting Price', value: '$0.40 / 1K' },
      { label: 'Delivery Start', value: '5 Mins' },
      { label: 'Active Services', value: '190+' },
    ],
  },
  {
    id: 'twitter',
    name: 'X (Twitter)',
    icon: xTwitterIcon,
    title: 'Best SMM Panel for X (Twitter)',
    description:
      'Amplify your tweets and spaces with fast X followers, retweets, impressions, and poll votes. Ideal for crypto projects, news outlets, and trending campaigns.',
    cta: 'Our X (Twitter) Service',
    metrics: [
      { label: 'Starting Price', value: '$0.08 / 1K' },
      { label: 'Delivery Start', value: 'Instant' },
      { label: 'Active Services', value: '340+' },
    ],
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    icon: tiktokIcon,
    title: 'Best SMM Panel for TikTok',
    description:
      'Push your short-form videos onto the For You Page with ultra-cheap TikTok views, followers, likes, saves, and live stream engagement starting at $0.01/1K.',
    cta: 'Our TikTok Service',
    metrics: [
      { label: 'Starting Price', value: '$0.01 / 1K' },
      { label: 'Delivery Start', value: 'Under 1 Min' },
      { label: 'Active Services', value: '720+' },
    ],
  },
  {
    id: 'telegram',
    name: 'Telegram',
    icon: telegramIcon,
    title: 'Best SMM Panel for Telegram',
    description:
      'Scale your Telegram channels and groups with non-drop members, post views, and emoji reactions. Built for high-volume communities and reseller automation.',
    cta: 'Our Telegram Service',
    metrics: [
      { label: 'Starting Price', value: '$0.03 / 1K' },
      { label: 'Delivery Start', value: 'Instant' },
      { label: 'Active Services', value: '410+' },
    ],
  },
  {
    id: 'spotify',
    name: 'Spotify',
    icon: spotifyIcon,
    title: 'Best SMM Panel for Spotify',
    description:
      'Help artists and labels gain momentum with geo-targeted Spotify streams, monthly listeners, playlist followers, and track saves with natural pacing.',
    cta: 'Our Spotify Service',
    metrics: [
      { label: 'Starting Price', value: '$0.25 / 1K' },
      { label: 'Delivery Start', value: '10 Mins' },
      { label: 'Active Services', value: '230+' },
    ],
  },
  {
    id: 'soundcloud',
    name: 'Sound Cloud',
    icon: soundcloudIcon,
    title: 'Best SMM Panel for SoundCloud',
    description:
      'Increase track plays, reposts, likes, and followers on SoundCloud so independent musicians and producers stand out to listeners and labels.',
    cta: 'Our SoundCloud Service',
    metrics: [
      { label: 'Starting Price', value: '$0.05 / 1K' },
      { label: 'Delivery Start', value: 'Under 2 Min' },
      { label: 'Active Services', value: '140+' },
    ],
  },
  {
    id: 'threads',
    name: 'Threads',
    icon: threadsIcon,
    title: 'Best SMM Panel for Threads',
    description:
      'Build early authority on Meta Threads with fast followers, post likes, and reposts delivered safely from high-quality accounts.',
    cta: 'Our Threads Service',
    metrics: [
      { label: 'Starting Price', value: '$0.12 / 1K' },
      { label: 'Delivery Start', value: '2 Mins' },
      { label: 'Active Services', value: '110+' },
    ],
  },
  {
    id: 'discord',
    name: 'Discord',
    icon: discordIcon,
    title: 'Best SMM Panel for Discord',
    description:
      'Populate your Discord server with online and offline members, server boosts, and community engagement for gaming, Web3, and creator hubs.',
    cta: 'Our Discord Service',
    metrics: [
      { label: 'Starting Price', value: '$0.45 / 1K' },
      { label: 'Delivery Start', value: '3 Mins' },
      { label: 'Active Services', value: '130+' },
    ],
  },
  {
    id: 'traffic',
    name: 'Traffic',
    icon: trafficIcon,
    title: 'Best SMM Panel for Website Traffic',
    description:
      'Drive targeted country-specific desktop and mobile visitors to your website, landing pages, or e-commerce store with real referral sources.',
    cta: 'Our Traffic Service',
    metrics: [
      { label: 'Starting Price', value: '$0.04 / 1K' },
      { label: 'Delivery Start', value: 'Under 5 Min' },
      { label: 'Active Services', value: '210+' },
    ],
  },
  {
    id: 'shopee',
    name: 'Shopee',
    icon: shopeeIcon,
    title: 'Best SMM Panel for Shopee',
    description:
      'Grow your Shopee store credibility with shop followers, product likes, and live stream viewers tailored for Southeast Asian e-commerce sellers.',
    cta: 'Our Shopee Service',
    metrics: [
      { label: 'Starting Price', value: '$0.18 / 1K' },
      { label: 'Delivery Start', value: '5 Mins' },
      { label: 'Active Services', value: '160+' },
    ],
  },
];

export default function ServicesSection() {
  const [activeId, setActiveId] = useState('facebook');
  const activePlatform = PLATFORMS.find((p) => p.id === activeId) || PLATFORMS[0];

  const row1 = PLATFORMS.slice(0, 6);
  const row2 = PLATFORMS.slice(6);

  const renderTab = (platform) => {
    const isActive = platform.id === activeId;
    return (
      <button
        key={platform.id}
        type="button"
        onClick={() => setActiveId(platform.id)}
        className={`inline-flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-lg text-xs sm:text-[13px] font-medium transition-all duration-200 cursor-pointer ${
          isActive
            ? 'btn-orange-glow text-white border border-[#ffaa66]'
            : 'bg-[#0e0b09] text-white/80 border border-white/15 hover:border-[#ff8a3d]/60 hover:text-white'
        }`}
      >
        <img
          src={platform.icon}
          alt={platform.name}
          className="w-5 h-5 rounded-full object-contain shrink-0"
        />
        <span className="whitespace-nowrap">{platform.name}</span>
      </button>
    );
  };

  return (
    <section id="services" className="relative bg-[#050403] py-16 sm:py-24 border-t border-white/5">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <StarSparkles />
          <div className="mb-4">
            <SectionPill>SMM Panel Services</SectionPill>
          </div>
          <h2 className="font-mono-heading font-bold text-2xl sm:text-3xl lg:text-[34px] leading-snug text-white mb-4">
            Our Affordable <span className="text-[#ff8a3d]">SMM Panel Services</span> for Your Brand
            Success
          </h2>
          <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
            Our social media marketing panel services cover every major platform at prices starting
            at $0.01. Resellers, creators, and businesses use our panel to grow their follower base,
            increase engagement, and drive conversions without overspending on social media
            marketing.
          </p>
        </div>

        {/* Platform Tabs */}
        <div className="space-y-3 mb-8 sm:mb-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {row1.map(renderTab)}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {row2.map(renderTab)}
          </div>
        </div>

        {/* Active Platform Showcase Card */}
        <div className="relative overflow-hidden rounded-2xl border border-[#ff8a3d]/35 bg-gradient-to-br from-[#120d09] via-[#0b0908] to-[#120d09] p-6 sm:p-10 lg:p-12 mb-10">
          {/* Subtle dot/noise texture */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'radial-gradient(rgba(255,138,61,0.22) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Visual Composition */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[340px] flex items-center justify-center">
                {/* Orange rounded folder/card backdrop */}
                <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-3xl bg-gradient-to-br from-[#ff9447] to-[#f25c05] shadow-[0_20px_60px_rgba(242,101,34,0.38)] flex items-center justify-center p-6">
                  <img
                    src={heroWoman}
                    alt={activePlatform.name}
                    className="w-full h-full object-contain drop-shadow-xl"
                  />

                  {/* Floating Active Platform Icon Badge */}
                  <div className="animate-float-slow absolute -top-4 -right-4 w-20 h-20 rounded-2xl bg-[#110c09]/95 border border-[#ff8a3d]/50 shadow-[0_12px_30px_rgba(0,0,0,0.6)] flex items-center justify-center p-3">
                    <img
                      src={activePlatform.icon}
                      alt={activePlatform.name}
                      className="w-12 h-12 object-contain"
                    />
                  </div>

                  {/* Floating Heart / Engagement Badge */}
                  <div className="absolute -top-3 -left-4 px-3 py-2 rounded-xl bg-white text-[#f25c05] font-bold text-xs shadow-xl flex items-center gap-1.5">
                    <span>♥</span>
                    <span>+24.8K</span>
                  </div>

                  {/* Floating Bottom Metrics Pill */}
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1.5 rounded-full bg-[#120d09] border border-[#ff8a3d]/50 text-[11px] font-semibold text-[#ff8a3d] shadow-lg">
                    {activePlatform.metrics[0].value} • {activePlatform.metrics[1].value}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Text */}
            <div className="lg:col-span-7 text-left">
              <h3 className="font-display font-bold text-xl sm:text-2xl text-[#ff8a3d] mb-4">
                {activePlatform.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed mb-6 max-w-xl">
                {activePlatform.description}
              </p>

              {/* Quick Mini Metrics */}
              <div className="grid grid-cols-3 gap-3 max-w-md mb-7">
                {activePlatform.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-lg bg-black/50 border border-white/10 px-3 py-2.5"
                  >
                    <p className="text-[10px] text-white/55 uppercase tracking-wider">{m.label}</p>
                    <p className="text-xs sm:text-sm font-bold text-white mt-0.5">{m.value}</p>
                  </div>
                ))}
              </div>

              <a
                href="#signup"
                className="btn-orange-glow inline-flex items-center gap-2 px-6 py-3 rounded-lg text-xs sm:text-sm font-semibold text-white"
              >
                <span>{activePlatform.cta}</span>
                <ArrowUpRightIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <a
            href="#signup"
            className="btn-orange-glow inline-flex items-center gap-2 px-7 py-3 rounded-lg text-xs sm:text-sm font-semibold text-white"
          >
            <span>View More Services &amp; Prices</span>
            <ArrowUpRightIcon className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
