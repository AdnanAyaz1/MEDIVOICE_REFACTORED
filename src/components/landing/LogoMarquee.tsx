'use client';

import { TRUSTED_LOGOS } from '@/constants';

export function LogoMarquee() {
  const logos = [...TRUSTED_LOGOS, ...TRUSTED_LOGOS, ...TRUSTED_LOGOS];

  return (
    <div className="relative overflow-hidden mb-16 group">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
      <div className="animate-marquee group-hover:[animation-play-state:paused] flex items-center gap-16 whitespace-nowrap py-4">
        {logos.map((logo, i) => (
          <span
            key={`${logo}-${i}`}
            className="text-lg font-semibold text-on-surface-variant/25 hover:text-on-surface-variant/50 transition-colors duration-300 cursor-default flex-shrink-0"
          >
            {logo}
          </span>
        ))}
      </div>
    </div>
  );
}
