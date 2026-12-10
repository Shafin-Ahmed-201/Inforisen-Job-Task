
export function LockIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

export function ArrowUpRightIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17L17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

export function StarSparkles({ align = 'center' }) {
  return (
    <div
      className={`flex items-center gap-2 mb-3 text-white/90 ${
        align === 'left' ? 'justify-start' : 'justify-center'
      }`}
    >
      <span className="text-[10px] opacity-60">✦</span>
      <span className="text-xs opacity-85">✦</span>
      <span className="text-base text-white">✦</span>
      <span className="text-xs opacity-85">✦</span>
      <span className="text-[10px] opacity-60">✦</span>
    </div>
  );
}

export function SectionPill({ children }) {
  return (
    <span className="inline-flex items-center px-3.5 py-1 rounded-md text-[11px] font-medium tracking-wide text-[#ff8a3d] bg-[#1a1008]/90 border border-[#ff8a3d]/35 shadow-[0_0_15px_rgba(255,138,61,0.12)]">
      {children}
    </span>
  );
}
